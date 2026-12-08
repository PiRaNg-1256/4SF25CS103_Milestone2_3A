export const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Education", "Other"];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

// Local date as YYYY-MM-DD (toISOString would give the UTC date).
export const today = () => new Date().toLocaleDateString("en-CA");

export function validateExpense({ title, amount, category, date }) {
  const errors = {};
  if (!title?.trim()) errors.title = "Title is required";
  else if (title.trim().length > 60) errors.title = "Keep the title under 60 characters";
  const n = Number(amount);
  if (amount === "" || !Number.isFinite(n) || n <= 0) errors.amount = "Enter an amount greater than 0";
  if (!CATEGORIES.includes(category)) errors.category = "Pick a category";
  if (!DATE_RE.test(date ?? "")) errors.date = "Pick a date";
  return errors;
}

// Model output is untrusted: coerce it into a safe form shape.
export function cleanParsed(raw, fallbackDate) {
  const amount = Number(raw?.amount);
  return {
    title: typeof raw?.title === "string" ? raw.title.trim().slice(0, 60) : "",
    amount: Number.isFinite(amount) && amount > 0 ? String(amount) : "",
    category: CATEGORIES.includes(raw?.category) ? raw.category : "Other",
    date: DATE_RE.test(raw?.date ?? "") ? raw.date : fallbackDate,
  };
}

export function totalsByCategory(expenses) {
  const totals = {};
  for (const e of expenses) totals[e.category] = (totals[e.category] || 0) + e.amount;
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
}
