import { formatMoney } from "../constants.js";

export default function BalanceSummary({ income, expense }) {
  const balance = income - expense;
  return (
    <section className="summary">
      <div className="box income">
        <span>Income</span>
        <strong>{formatMoney(income)}</strong>
      </div>
      <div className="box expense">
        <span>Expense</span>
        <strong>{formatMoney(expense)}</strong>
      </div>
      <div className={`box balance ${balance < 0 ? "negative" : ""}`}>
        <span>Balance</span>
        <strong>{formatMoney(balance)}</strong>
      </div>
    </section>
  );
}
