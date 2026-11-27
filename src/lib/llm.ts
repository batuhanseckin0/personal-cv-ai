export type LlmProvider = "gemini" | "openai";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface StreamChatOptions {
  provider: LlmProvider;
  apiKey: string;
  model: string;
  systemPrompt: string;
  messages: ChatTurn[];
  fetchFn?: typeof fetch;
  signal?: AbortSignal;
}

/**
 * Streams text deltas from either Google Gemini or OpenAI Chat Completions APIs.
 */
export async function* streamChatCompletion(
  options: StreamChatOptions
): AsyncGenerator<string, void, unknown> {
  const fetchImpl = options.fetchFn ?? fetch;

  if (options.provider === "openai") {
    yield* streamOpenAi(options, fetchImpl);
    return;
  }

  yield* streamGemini(options, fetchImpl);
}

async function* streamGemini(
  options: StreamChatOptions,
  fetchImpl: typeof fetch
): AsyncGenerator<string, void, unknown> {
  const requestBody = JSON.stringify({
    systemInstruction: {
      parts: [{ text: options.systemPrompt }],
    },
    contents: options.messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 700,
    },
  });

  const candidateModels = Array.from(
    new Set([options.model, "gemini-flash-lite-latest", "gemini-flash-latest"])
  );

  let response: Response | null = null;
  for (const modelName of candidateModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelName
    )}:streamGenerateContent?alt=sse`;

    response = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": options.apiKey,
      },
      body: requestBody,
      signal: options.signal,
    });

    if (response.ok && response.body) {
      break;
    }
    if (response.status !== 503 && response.status !== 404) {
      break;
    }
  }

  if (!response || !response.ok || !response.body) {
    const status = response?.status ?? 500;
    const errText = response ? await response.text().catch(() => "") : "";
    throw new Error(`Gemini API error (${status}): ${errText.slice(0, 300)}`);
  }

  for await (const payload of parseSseEvents(response.body)) {
    if (payload === "[DONE]") break;
    try {
      const parsed = JSON.parse(payload) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const parts = parsed.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.text) {
          yield part.text;
        }
      }
    } catch {
      // Ignore partial keepalive frames
    }
  }
}

async function* streamOpenAi(
  options: StreamChatOptions,
  fetchImpl: typeof fetch
): AsyncGenerator<string, void, unknown> {
  const response = await fetchImpl("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${options.apiKey}`,
    },
    body: JSON.stringify({
      model: options.model,
      stream: true,
      temperature: 0.4,
      max_tokens: 700,
      messages: [
        { role: "system", content: options.systemPrompt },
        ...options.messages,
      ],
    }),
    signal: options.signal,
  });

  if (!response.ok || !response.body) {
    const errText = await response.text().catch(() => "");
    throw new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 300)}`);
  }

  for await (const payload of parseSseEvents(response.body)) {
    if (payload === "[DONE]") break;
    try {
      const parsed = JSON.parse(payload) as {
        choices?: Array<{ delta?: { content?: string } }>;
      };
      const delta = parsed.choices?.[0]?.delta?.content;
      if (delta) {
        yield delta;
      }
    } catch {
      // Ignore partial keepalive frames
    }
  }
}

async function* parseSseEvents(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<string, void, unknown> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (data) {
          yield data;
        }
      }
    }

    const tail = buffer.trim();
    if (tail.startsWith("data:")) {
      const data = tail.slice(5).trim();
      if (data) yield data;
    }
  } finally {
    reader.releaseLock();
  }
}
