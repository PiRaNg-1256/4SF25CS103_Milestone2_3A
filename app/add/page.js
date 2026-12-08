"use client";
import { useRouter } from "next/navigation";
import Card from "@/components/Card";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpenseContext";

export default function AddPage() {
  const { loaded, addExpense } = useExpenses();
  const router = useRouter();
  if (!loaded) return <p className="text-stone-500">Loading…</p>;
  return (
    <Card>
      <h1 className="mb-4 text-lg font-semibold">Add expense</h1>
      <ExpenseForm aiFill submitLabel="Save expense" onSubmit={(data) => { addExpense(data); router.push("/"); }} />
    </Card>
  );
}
