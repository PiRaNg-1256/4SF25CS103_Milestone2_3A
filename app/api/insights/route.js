import { askGemini } from "@/lib/gemini";

export async function POST(request) {
  const { expenses } = await request.json().catch(() => ({}));
  if (!Array.isArray(expenses) || expenses.length === 0) {
    return Response.json({ error: "No expenses to analyse." }, { status: 400 });
  }
  // shortcut: sends only the latest 300 entries; summarise server-side if users log more.
  const rows = expenses.slice(0, 300).map((e) => ({
    title: String(e.title).slice(0, 60),
    amount: Number(e.amount) || 0,
    category: String(e.category).slice(0, 20),
    date: String(e.date).slice(0, 10),
  }));
  try {
    const raw = await askGemini(
      `You are a personal finance coach for a student in India. Analyse these expenses (amounts in INR).
Reply with JSON only: {"summary": 2-3 sentences on spending patterns citing real numbers, "tips": [3 specific, actionable saving tips based on this data]}.
Expenses: ${JSON.stringify(rows)}`
    );
    const tips = Array.isArray(raw.tips) ? raw.tips.filter((t) => typeof t === "string").slice(0, 5) : [];
    if (typeof raw.summary !== "string") throw new Error("AI returned an unexpected response");
    return Response.json({ summary: raw.summary, tips });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 502 });
  }
}
