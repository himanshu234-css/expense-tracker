
import { useExpense } from "../context/ExpenseContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const ExpensePieChart = () => {

  const { expenses } = useExpense();

  // Calculate category-wise expenses
  const categoryData = expenses.reduce((acc, expense) => {

    const existingCategory = acc.find(
      (item) => item.name === expense.category
    );

    if (existingCategory) {
      existingCategory.value += expense.amount;
    } else {
      acc.push({
        name: expense.category,
        value: expense.amount
      });
    }

    return acc;

  }, []);

  const COLORS = [
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff8042",
    "#0088FE",
    "#00C49F"
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-4">
        Expenses by Category
      </h2>

      {categoryData.length === 0 ? (
        <p className="text-gray-500">
          No expense data available.
        </p>
      ) : (

        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >

              {categoryData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}

            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>

        </ResponsiveContainer>

      )}

    </div>
  );
};
export default ExpensePieChart;
