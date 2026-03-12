import { useState, useEffect } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import BalanceChart from "./components/BalanceChart";
import CategoryChart from "./components/CategoryChart";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => {
    setTransactions([...transactions, { ...t, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const balance = transactions.reduce((acc, t) => {
    return t.type === "income" ? acc + t.amount : acc - t.amount;
  }, 0);

  return (
    <div className="container">
      <h1>Expense Tracker Dashboard</h1>

      <h2>Balance: ₹{balance}</h2>

      <TransactionForm addTransaction={addTransaction} />

      <h2>Transactions</h2>
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />

      <h2>Balance History</h2>
      <BalanceChart transactions={transactions} />

      <h2>Spending by Category</h2>
      <CategoryChart transactions={transactions} />
    </div>
  );
}

export default App;