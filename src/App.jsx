import { useEffect, useMemo, useReducer, useState } from "react";
import { STORAGE_KEY } from "./constants.js";
import { loadInitial, reducer } from "./reducer.js";
import BalanceSummary from "./components/BalanceSummary.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import Filters from "./components/Filters.jsx";
import TransactionList from "./components/TransactionList.jsx";
import CategoryChart from "./components/CategoryChart.jsx";

export default function App() {
  const [transactions, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ month: "", category: "all" });

  // Save to localStorage whenever transactions change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      /* storage unavailable - ignore */
    }
  }, [transactions]);

  // Apply both filters (month + category), newest first.
  const filtered = useMemo(
    () =>
      transactions
        .filter((t) => !filters.month || t.date.startsWith(filters.month))
        .filter((t) => filters.category === "all" || t.category === filters.category)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [transactions, filters]
  );

  // Totals calculated with reduce().
  const totals = useMemo(
    () =>
      filtered.reduce(
        (sum, t) => {
          if (t.type === "income") sum.income += t.amount;
          else sum.expense += t.amount;
          return sum;
        },
        { income: 0, expense: 0 }
      ),
    [filtered]
  );

  // Expense total per category, for the bar chart.
  const byCategory = useMemo(() => {
    const map = filtered
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});
    return Object.entries(map)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [filtered]);

  const handleSave = (data) => {
    if (editing) {
      dispatch({ type: "EDIT", payload: { ...data, id: editing.id } });
      setEditing(null);
    } else {
      dispatch({ type: "ADD", payload: data });
    }
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE", id });
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="app">
      <h1>💰 Expense Tracker</h1>

      <BalanceSummary income={totals.income} expense={totals.expense} />

      <TransactionForm
        key={editing ? editing.id : "new"}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <Filters filters={filters} onChange={setFilters} />

      <TransactionList
        transactions={filtered}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

      <CategoryChart data={byCategory} />
    </div>
  );
}
