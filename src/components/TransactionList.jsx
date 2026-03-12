function TransactionList({ transactions, deleteTransaction }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Delete</th>
        </tr>
      </thead>

      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{t.date}</td>
            <td>{t.category}</td>
            <td>{t.type}</td>
            <td style={{ color: t.type === "income" ? "green" : "red" }}>
              ₹{t.amount}
            </td>
            <td>
              <button onClick={() => deleteTransaction(t.id)}>X</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TransactionList;