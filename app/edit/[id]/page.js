"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Card from "@/components/Card";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpenseContext";

export default function EditPage() {
  const { id } = useParams();
  const { expenses, loaded, updateExpense } = useExpenses();
  const router = useRouter();
  const expense = expenses.find((e) => e.id === id);

  if (!loaded) return <p className="text-stone-500">Loading…</p>;
  if (!expense) return <p>Expense not found. <Link href="/" className="text-emerald-700 underline">Back to dashboard</Link></p>;

  return (
    <Card>
      <h1 className="mb-4 text-lg font-semibold">Edit expense</h1>
      <ExpenseForm initial={expense} submitLabel="Update expense" onSubmit={(data) => { updateExpense(id, data); router.push("/"); }} />
    </Card>
  );
}
