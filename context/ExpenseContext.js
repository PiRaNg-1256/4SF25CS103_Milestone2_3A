"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext(null);
const KEY = "spendwise-expenses";

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {} // corrupted storage: start empty rather than crash
    // localStorage only exists in the browser; reading it after mount avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpenses(saved);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(expenses));
  }, [expenses, loaded]);

  const addExpense = (data) => setExpenses((prev) => [{ ...data, id: crypto.randomUUID() }, ...prev]);
  const updateExpense = (id, data) => setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  const deleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  return (
    <ExpenseContext.Provider value={{ expenses, loaded, addExpense, updateExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpenses = () => useContext(ExpenseContext);
