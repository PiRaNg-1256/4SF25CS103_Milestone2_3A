import { test } from "node:test";
import assert from "node:assert/strict";
import { validateExpense, cleanParsed, totalsByCategory } from "./expenses.js";

test("validateExpense flags bad input and passes good input", () => {
  assert.deepEqual(Object.keys(validateExpense({ title: " ", amount: "-5", category: "X", date: "" })).sort(),
    ["amount", "category", "date", "title"]);
  assert.deepEqual(validateExpense({ title: "Lunch", amount: "120", category: "Food", date: "2026-12-08" }), {});
});

test("cleanParsed coerces untrusted model output", () => {
  assert.deepEqual(cleanParsed({ title: "Uber", amount: "450", category: "Transport", date: "2026-12-07" }, "2026-12-08"),
    { title: "Uber", amount: "450", category: "Transport", date: "2026-12-07" });
  assert.deepEqual(cleanParsed({ amount: -3, category: "Rockets", date: "yesterday" }, "2026-12-08"),
    { title: "", amount: "", category: "Other", date: "2026-12-08" });
  assert.deepEqual(cleanParsed(null, "2026-12-08").category, "Other");
});

test("totalsByCategory sums and sorts descending", () => {
  assert.deepEqual(totalsByCategory([
    { category: "Food", amount: 100 }, { category: "Bills", amount: 500 }, { category: "Food", amount: 50 },
  ]), [["Bills", 500], ["Food", 150]]);
});
