"use client";
import { useState } from "react";
import Button from "./Button";
import { CATEGORIES, today, validateExpense } from "@/lib/expenses";

const EMPTY = { title: "", amount: "", category: "Food", date: "" };
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-emerald-600 focus:outline-none";

export default function ExpenseForm({ initial = EMPTY, onSubmit, submitLabel, aiFill = false }) {
  const [form, setForm] = useState({ ...initial, amount: String(initial.amount), date: initial.date || today() });
  const [errors, setErrors] = useState({});
  const [text, setText] = useState("");
  const [aiState, setAiState] = useState({ loading: false, error: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateExpense(form);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit({ ...form, title: form.title.trim(), amount: Number(form.amount) });
  };

  const handleAiFill = async () => {
    setAiState({ loading: true, error: "" });
    try {
      const res = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, today: today() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not read that expense");
      setForm(data);
      setErrors({});
      setAiState({ loading: false, error: "" });
    } catch (err) {
      setAiState({ loading: false, error: err.message });
    }
  };

  const field = (name, label, control) => (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {control}
      {errors[name] && <span className="mt-1 block text-sm text-red-700">{errors[name]}</span>}
    </label>
  );

  return (
    <div className="space-y-6">
      {aiFill && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="mb-2 text-sm font-medium text-emerald-900">Describe it in plain words and AI fills the form</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              className={`${input} bg-white`}
              placeholder="e.g. Paid 450 for an Uber to the airport yesterday"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
            />
            <Button type="button" onClick={handleAiFill} disabled={!text.trim() || aiState.loading}>
              {aiState.loading ? "Reading…" : "Fill with AI"}
            </Button>
          </div>
          {aiState.error && <p className="mt-2 text-sm text-red-700">{aiState.error}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {field("title", "Title", <input name="title" className={input} value={form.title} onChange={handleChange} />)}
        </div>
        {field("amount", "Amount (₹)",
          <input name="amount" type="number" min="0" step="0.01" className={input} value={form.amount} onChange={handleChange} />)}
        {field("date", "Date", <input name="date" type="date" className={input} value={form.date} onChange={handleChange} />)}
        {field("category", "Category",
          <select name="category" className={input} value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>)}
        <div className="flex items-end">
          <Button type="submit" className="w-full">{submitLabel}</Button>
        </div>
      </form>
    </div>
  );
}
