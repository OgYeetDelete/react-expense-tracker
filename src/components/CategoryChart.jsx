import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

function CategoryChart({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};

  expenses.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const data = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key]
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;