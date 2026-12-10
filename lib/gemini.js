// 503 = model overloaded, 429 = rate limited, 500 = transient: worth another try.
const RETRYABLE = [429, 500, 503];

// Server-only: the API key never reaches the browser.
export async function askGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not set on the server");
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  // Overload is per model: retry once, then fall back to Flash-Lite.
  const attempts = [model, model, "gemini-flash-lite-latest"];
  let error;
  for (const [i, m] of attempts.entries()) {
    if (i > 0) await new Promise((r) => setTimeout(r, 1000));
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}");
    }
    const body = await res.json().catch(() => ({}));
    error = new Error(`AI service error (${res.status}): ${body.error?.message || res.statusText}`);
    if (!RETRYABLE.includes(res.status)) break;
  }
  throw error;
}
