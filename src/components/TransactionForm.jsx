import { useState } from "react";
import { CATEGORIES } from "../constants.js";

const today = () => new Date().toISOString().slice(0, 10);

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = "Title is required.";
  else if (values.title.trim().length < 2) errors.title = "Title must be at least 2 characters.";

  if (values.amount === "") errors.amount = "Amount is required.";
  else if (isNaN(Number(values.amount)) || Number(values.amount) <= 0)
    errors.amount = "Amount must be a number greater than 0.";

  if (!values.category) errors.category = "Please choose a category.";
  if (!values.date) errors.date = "Date is required.";
  return errors;
}

export default function TransactionForm({ editing, onSave, onCancel }) {
  const [values, setValues] = useState(
    editing
      ? { ...editing, amount: String(editing.amount) }
      : { title: "", amount: "", type: "expense", category: "", date: today() }
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      title: values.title.trim(),
      amount: Number(values.amount),
      type: values.type,
      category: values.category,
      date: values.date,
    });

    if (!editing) {
      setValues({ title: "", amount: "", type: "expense", category: "", date: today() });
    }
  };

  return (
    <section className="card">
      <h2>{editing ? "Edit Transaction" : "Add Transaction"}</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={values.title} onChange={handleChange} placeholder="e.g. Bus pass" />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        <div className="field">
          <label htmlFor="amount">Amount (₹)</label>
          <input id="amount" name="amount" type="number" min="0" step="0.01" value={values.amount} onChange={handleChange} placeholder="450" />
          {errors.amount && <p className="error">{errors.amount}</p>}
        </div>

        <div className="field">
          <label htmlFor="type">Type</label>
          <select id="type" name="type" value={values.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={values.category} onChange={handleChange}>
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" value={values.date} onChange={handleChange} />
          {errors.date && <p className="error">{errors.date}</p>}
        </div>

        <div className="actions">
          <button type="submit">{editing ? "Update" : "Add"}</button>
          {editing && (
            <button type="button" className="secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
