import assert from "node:assert/strict";
import test from "node:test";
import { extractClientIp, SlidingWindowRateLimiter } from "../src/lib/rateLimit";

test("SlidingWindowRateLimiter enforces limit and resets after window", () => {
  let currentTime = 1_000_000;
  const limiter = new SlidingWindowRateLimiter({
    maxRequests: 2,
    windowMs: 60_000,
    now: () => currentTime,
  });

  const first = limiter.check("1.2.3.4");
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  currentTime += 1_000;
  const second = limiter.check("1.2.3.4");
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  currentTime += 1_000;
  const third = limiter.check("1.2.3.4");
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 1);

  // Advance past the first hit's 60s window
  currentTime += 59_000;
  const fourth = limiter.check("1.2.3.4");
  assert.equal(fourth.allowed, true);
});

test("extractClientIp parses x-forwarded-for and falls back cleanly", () => {
  const h1 = new Headers({ "x-forwarded-for": "203.0.113.10, 10.0.0.1" });
  assert.equal(extractClientIp(h1), "203.0.113.10");

  const h2 = new Headers({ "x-real-ip": "198.51.100.5" });
  assert.equal(extractClientIp(h2), "198.51.100.5");

  assert.equal(extractClientIp(new Headers()), "unknown");
});
