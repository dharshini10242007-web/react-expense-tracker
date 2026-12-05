export const CATEGORIES = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Health",
  "Salary",
  "Other",
];

export const STORAGE_KEY = "expense-tracker-transactions";

export const formatMoney = (n) =>
  "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
