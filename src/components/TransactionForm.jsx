import { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");

  const handleSubmit = () => {
    if (!amount || !category) return;

    addTransaction({
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    });

    setAmount("");
    setCategory("");
  };

  return (
    <div className="form">
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default TransactionForm;