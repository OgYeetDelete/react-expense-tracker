import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function BalanceChart({ transactions }) {
  let runningBalance = 0;

  const chartData = transactions.map((t) => {
    runningBalance =
      t.type === "income"
        ? runningBalance + t.amount
        : runningBalance - t.amount;

    return {
      name: t.date,
      balance: runningBalance
    };
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="balance" stroke="#8884d8" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default BalanceChart;