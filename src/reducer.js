import { STORAGE_KEY } from "./constants.js";

const sample = {
  id: crypto.randomUUID(),
  title: "Bus pass",
  amount: 450,
  type: "expense",
  category: "Travel",
  date: "2026-12-01",
};

// Load saved data from localStorage (falls back to one sample transaction).
export function loadInitial() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    /* ignore bad data */
  }
  return [sample];
}

// Add, edit and delete actions are all handled here.
export function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [{ ...action.payload, id: crypto.randomUUID() }, ...state];
    case "EDIT":
      return state.map((t) => (t.id === action.payload.id ? action.payload : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}
