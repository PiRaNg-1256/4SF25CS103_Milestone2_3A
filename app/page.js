"use client";
import { useState } from "react";
import Link from "next/link";
import Card from "@/components/Card";
import ExpenseItem from "@/components/ExpenseItem";
import { useExpenses } from "@/context/ExpenseContext";
import { CATEGORIES, formatINR, today } from "@/lib/expenses";

export default function Dashboard() {
  const { expenses, loaded, deleteExpense } = useExpenses();
  const [filter, setFilter] = useState("All");

  if (!loaded) return <p className="text-stone-500">Loading…</p>;

  const month = today().slice(0, 7);
  const monthTotal = expenses.filter((e) => e.date.startsWith(month)).reduce((s, e) => s + e.amount, 0);
  const allTotal = expenses.reduce((s, e) => s + e.amount, 0);
  const shown = [...expenses]
    .filter((e) => filter === "All" || e.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="This month"><p className="text-2xl font-semibold tabular-nums">{formatINR(monthTotal)}</p></Card>
        <Card title="All time"><p className="text-2xl font-semibold tabular-nums">{formatINR(allTotal)}</p></Card>
        <Card title="Entries"><p className="text-2xl font-semibold tabular-nums">{expenses.length}</p></Card>
      </div>

      <Card>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-semibold">Expenses</h1>
          <select
            aria-label="Filter by category"
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All", ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {expenses.length === 0 ? (
          <p className="py-8 text-center text-stone-500">
            No expenses yet. <Link href="/add" className="font-medium text-emerald-700 underline">Add your first one</Link>.
          </p>
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-stone-500">Nothing in {filter}.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {shown.map((e) => <ExpenseItem key={e.id} expense={e} onDelete={deleteExpense} />)}
          </ul>
        )}
      </Card>
    </div>
  );
}
