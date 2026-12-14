import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { formatCategoryLabel, formatCurrency } from "../utils/format";

const COLORS = [
  "#2563eb",
  "#059669",
  "#d97706",
  "#e11d48",
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#4f46e5",
];

/**
 * Displays a donut chart of total spending grouped by category.
 */
function SpendingChart({ transactions }) {
  const categoryTotals = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const category = t.category || "other";
      acc[category] = (acc[category] || 0) + Number(t.amount);
      return acc;
    }, {});

  const data = Object.entries(categoryTotals).map(([name, value]) => ({
    name: formatCategoryLabel(name),
    value: Number(value.toFixed(2)),
  }));

  return (
    <section className="surface-card">
      <h2 className="section-heading">Spending by category</h2>
      {data.length === 0 ? (
        <div className="empty-state">
          Add an expense to see your category breakdown.
        </div>
      ) : (
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={270}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="48%"
                innerRadius={56}
                outerRadius={88}
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend verticalAlign="bottom" height={32} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default SpendingChart;
