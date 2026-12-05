import { formatMoney } from "../constants.js";

export default function TransactionRow({ transaction: t, onEdit, onDelete }) {
  const sign = t.type === "income" ? "+" : "-";
  return (
    <li className="row">
      <div className="info">
        <strong>{t.title}</strong>
        <span className="muted">
          {t.category} • {t.date}
        </span>
      </div>
      <span className={`amount ${t.type}`}>
        {sign}
        {formatMoney(t.amount)}
      </span>
      <div className="row-actions">
        <button type="button" className="small" onClick={() => onEdit(t)}>Edit</button>
        <button type="button" className="small danger" onClick={() => onDelete(t.id)}>Delete</button>
      </div>
    </li>
  );
}
