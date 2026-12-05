import { CATEGORIES } from "../constants.js";

export default function Filters({ filters, onChange }) {
  return (
    <section className="card filters">
      <div className="field">
        <label htmlFor="f-month">Month</label>
        <input
          id="f-month"
          type="month"
          value={filters.month}
          onChange={(e) => onChange({ ...filters, month: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="f-category">Category</label>
        <select
          id="f-category"
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <button type="button" className="secondary" onClick={() => onChange({ month: "", category: "all" })}>
        Clear filters
      </button>
    </section>
  );
}
