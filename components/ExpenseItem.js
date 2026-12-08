import Link from "next/link";
import Button from "./Button";
import { formatINR } from "@/lib/expenses";

export default function ExpenseItem({ expense: { id, title, amount, category, date }, onDelete }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        <p className="text-sm text-stone-500">{category} · {date}</p>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <span className="mr-2 font-semibold tabular-nums">{formatINR(amount)}</span>
        <Link href={`/edit/${id}`} className="rounded-lg px-3 py-2 text-sm text-stone-600 hover:bg-stone-100">Edit</Link>
        <Button variant="danger" onClick={() => onDelete(id)}>Delete</Button>
      </div>
    </li>
  );
}
