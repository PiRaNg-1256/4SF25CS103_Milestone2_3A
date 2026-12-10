import { test } from "node:test";
import assert from "node:assert/strict";
import { askGemini } from "./gemini.js";

process.env.GEMINI_API_KEY = "test-key";

// Stub fetch with a queue of [status, body] replies and record the URLs called.
function stubFetch(replies) {
  const urls = [];
  globalThis.fetch = async (url) => {
    urls.push(url);
    const [status, body] = replies.shift();
    return new Response(JSON.stringify(body), { status });
  };
  return urls;
}

const ok = (obj) => [200, { candidates: [{ content: { parts: [{ text: JSON.stringify(obj) }] } }] }];
const overloaded = [503, { error: { message: "The model is overloaded. Please try again later." } }];

test("retries a 503, then falls back to Flash-Lite", async () => {
  const urls = stubFetch([overloaded, overloaded, ok({ title: "Uber" })]);
  assert.deepEqual(await askGemini("x"), { title: "Uber" });
  assert.equal(urls.length, 3);
  assert.match(urls[0], /gemini-flash-latest/);
  assert.match(urls[2], /gemini-flash-lite-latest/);
});

test("gives up after all attempts and surfaces Google's message", async () => {
  stubFetch([overloaded, overloaded, overloaded]);
  await assert.rejects(askGemini("x"), /AI service error \(503\): The model is overloaded/);
});

test("does not retry a non-transient error like a bad key", async () => {
  const urls = stubFetch([[400, { error: { message: "API key not valid." } }]]);
  await assert.rejects(askGemini("x"), /\(400\): API key not valid/);
  assert.equal(urls.length, 1);
});
