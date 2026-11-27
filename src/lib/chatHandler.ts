import { z } from "zod";
import { cvData } from "@/data/cv";
import { streamChatCompletion, type LlmProvider } from "@/lib/llm";
import { buildSystemPrompt } from "@/lib/prompt";
import { extractClientIp, SlidingWindowRateLimiter } from "@/lib/rateLimit";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1, "Message cannot be empty").max(1000, "Message is too long"),
});

const chatRequestSchema = z.object({
  messages: z
    .array(messageSchema)
    .min(1, "At least one message is required")
    .max(12, "Conversation history limit exceeded")
    .refine((msgs) => msgs[msgs.length - 1]?.role === "user", {
      message: "Last message must be from the user",
    }),
});

const parsedMaxPerMin = Number.parseInt(process.env.RATE_LIMIT_MAX_PER_MIN ?? "15", 10);
const defaultLimiter = new SlidingWindowRateLimiter({
  maxRequests: Number.isFinite(parsedMaxPerMin) && parsedMaxPerMin > 0 ? parsedMaxPerMin : 15,
  windowMs: 60_000,
});

export interface ChatHandlerDeps {
  limiter?: SlidingWindowRateLimiter;
  fetchFn?: typeof fetch;
  apiKey?: string;
  provider?: LlmProvider;
  model?: string;
  allowedOrigin?: string;
}

export async function handleChatRequest(
  request: Request,
  deps?: ChatHandlerDeps
): Promise<Response> {
  const allowedOrigin = deps?.allowedOrigin ?? process.env.ALLOWED_ORIGIN?.trim();
  const origin = request.headers.get("origin");
  if (allowedOrigin && origin && origin !== allowedOrigin) {
    return Response.json({ error: "Origin not allowed." }, { status: 403 });
  }

  const limiter = deps?.limiter ?? defaultLimiter;
  const ip = extractClientIp(request.headers);
  const limit = limiter.check(ip);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many requests. Please wait a moment before asking again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 }
    );
  }

  const providerRaw = (deps?.provider ?? process.env.LLM_PROVIDER ?? "gemini").toLowerCase();
  const provider: LlmProvider = providerRaw === "openai" ? "openai" : "gemini";

  const apiKey =
    deps?.apiKey ??
    process.env.LLM_API_KEY ??
    (provider === "openai" ? process.env.OPENAI_API_KEY : process.env.GEMINI_API_KEY);

  if (!apiKey || apiKey === "your_api_key_here") {
    return Response.json(
      {
        error:
          "AI assistant is not configured yet. Set LLM_API_KEY in your environment variables.",
      },
      { status: 503 }
    );
  }

  const model =
    deps?.model ??
    process.env.LLM_MODEL ??
    (provider === "openai" ? "gpt-4o-mini" : "gemini-flash-lite-latest");

  const systemPrompt = buildSystemPrompt(cvData);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (payload: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      try {
        for await (const delta of streamChatCompletion({
          provider,
          apiKey,
          model,
          systemPrompt,
          messages: parsed.data.messages,
          fetchFn: deps?.fetchFn,
          signal: request.signal,
        })) {
          sendEvent({ delta });
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to generate AI response.";
        sendEvent({ error: message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-RateLimit-Remaining": String(limit.remaining),
    },
  });
}
