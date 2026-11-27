import assert from "node:assert/strict";
import test from "node:test";
import { handleChatRequest } from "../src/lib/chatHandler";
import { SlidingWindowRateLimiter } from "../src/lib/rateLimit";

function makeSseResponse(lines: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const line of lines) {
        controller.enqueue(encoder.encode(`${line}\n\n`));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

test("handleChatRequest rejects invalid payload and missing API key", async () => {
  const badRes = await handleChatRequest(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [] }),
    }),
    { apiKey: "test-key", limiter: new SlidingWindowRateLimiter() }
  );
  assert.equal(badRes.status, 400);

  const missingKeyRes = await handleChatRequest(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }),
    }),
    { apiKey: "", limiter: new SlidingWindowRateLimiter() }
  );
  assert.equal(missingKeyRes.status, 503);
});

test("handleChatRequest enforces origin check and rate limit", async () => {
  const forbiddenRes = await handleChatRequest(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        origin: "https://evil.example",
      },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hi" }] }),
    }),
    {
      apiKey: "test-key",
      allowedOrigin: "https://my-cv.onrender.com",
      limiter: new SlidingWindowRateLimiter(),
    }
  );
  assert.equal(forbiddenRes.status, 403);

  const limiter = new SlidingWindowRateLimiter({ maxRequests: 1, windowMs: 60_000 });
  const mockFetch: typeof fetch = async () =>
    makeSseResponse([
      'data: {"candidates":[{"content":{"parts":[{"text":"Hello!"}]}}]}',
      "data: [DONE]",
    ]);

  const okRes = await handleChatRequest(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "1.1.1.1" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hi" }] }),
    }),
    { apiKey: "test-key", provider: "gemini", fetchFn: mockFetch, limiter }
  );
  assert.equal(okRes.status, 200);
  const bodyText = await okRes.text();
  assert.match(bodyText, /"delta":"Hello!"/);
  assert.match(bodyText, /\[DONE\]/);

  const throttledRes = await handleChatRequest(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "1.1.1.1" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Hi again" }] }),
    }),
    { apiKey: "test-key", provider: "gemini", fetchFn: mockFetch, limiter }
  );
  assert.equal(throttledRes.status, 429);
});
