import TransactionRow from "./TransactionRow.jsx";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <section className="card">
      <h2>Transactions</h2>
      {transactions.length === 0 ? (
        <p className="muted">No transactions found.</p>
      ) : (
        <ul className="list">
          {transactions.map((t) => (
            <TransactionRow key={t.id} transaction={t} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}
