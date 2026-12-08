"use client";
import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { useExpenses } from "@/context/ExpenseContext";
import { formatINR, totalsByCategory } from "@/lib/expenses";

export default function InsightsPage() {
  const { expenses, loaded } = useExpenses();
  const [state, setState] = useState({ loading: false, error: "", data: null });
  const totals = totalsByCategory(expenses);
  const max = totals[0]?.[1] || 1;

  const generate = async () => {
    setState({ loading: true, error: "", data: null });
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expenses }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not generate insights");
      setState({ loading: false, error: "", data });
    } catch (err) {
      setState({ loading: false, error: err.message, data: null });
    }
  };

  if (!loaded) return <p className="text-stone-500">Loading…</p>;
  if (expenses.length === 0) return <Card><p className="text-stone-500">Add a few expenses first, then come back for insights.</p></Card>;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card title="Spending by category">
        <ul className="space-y-3">
          {totals.map(([category, total]) => (
            <li key={category}>
              <div className="flex justify-between text-sm">
                <span>{category}</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-stone-100">
                <div className="h-2 rounded-full bg-emerald-600" style={{ width: `${(total / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="AI analysis">
        {!state.data && !state.loading && (
          <p className="mb-4 text-sm text-stone-600">Get a read on where your money goes and three concrete ways to save.</p>
        )}
        {state.loading && <p className="mb-4 text-sm text-stone-500">Analysing {expenses.length} expenses…</p>}
        {state.error && <p className="mb-4 text-sm text-red-700">{state.error}</p>}
        {state.data && (
          <div className="mb-4 space-y-3">
            <p>{state.data.summary}</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {state.data.tips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ol>
          </div>
        )}
        <Button onClick={generate} disabled={state.loading}>
          {state.data ? "Regenerate" : "Generate insights"}
        </Button>
      </Card>
    </div>
  );
}
