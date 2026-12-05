import { formatMoney } from "../constants.js";

// Bar chart made only with HTML + CSS: each bar's width is a percentage.
export default function CategoryChart({ data }) {
  const max = Math.max(...data.map((d) => d.total), 0);

  return (
    <section className="card">
      <h2>Expenses by Category</h2>
      {data.length === 0 ? (
        <p className="muted">No expenses to show.</p>
      ) : (
        <div className="chart">
          {data.map((d) => {
            const percent = max ? (d.total / max) * 100 : 0;
            return (
              <div className="bar-row" key={d.category}>
                <span className="bar-label">{d.category}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${percent}%` }} />
                </div>
                <span className="bar-value">{formatMoney(d.total)}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
