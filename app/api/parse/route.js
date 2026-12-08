import { askGemini } from "@/lib/gemini";
import { CATEGORIES, cleanParsed } from "@/lib/expenses";

export async function POST(request) {
  const { text, today } = await request.json().catch(() => ({}));
  if (typeof text !== "string" || !text.trim() || text.length > 500) {
    return Response.json({ error: "Describe the expense in under 500 characters." }, { status: 400 });
  }
  const date = /^\d{4}-\d{2}-\d{2}$/.test(today ?? "") ? today : new Date().toISOString().slice(0, 10);
  try {
    const raw = await askGemini(
      `Extract a single expense from the user's text. Today is ${date}; resolve relative dates like "yesterday".
Reply with JSON only: {"title": short description, "amount": number in INR, "category": one of ${CATEGORIES.join(", ")}, "date": "YYYY-MM-DD"}.
Text: ${JSON.stringify(text)}`
    );
    return Response.json(cleanParsed(raw, date));
  } catch (err) {
    return Response.json({ error: err.message }, { status: 502 });
  }
}
