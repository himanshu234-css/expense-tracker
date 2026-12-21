
import { useExpense } from "../context/ExpenseContext";
import ExpensePieChart from "../components/ExpensePieChart";
const Dashboard = () => {

  const { expenses } = useExpense();
  const totalExpenses = expenses.length;
  const totalAmount = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const recentExpenses = expenses.slice(-3).reverse();

  return (
    <div className="space-y-6">

      <ExpensePieChart />

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="text-gray-500">
          Welcome back! Here's your expense overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-500">Total Expenses</p>
          <h3 className="text-3xl font-bold text-purple-700 mt-2">
            {totalExpenses}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-500">Total Amount</p>
          <h3 className="text-3xl font-bold text-red-600 mt-2">
            ₹{totalAmount}
          </h3>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">

        <h3 className="text-xl font-bold mb-4">
          Recent Expenses
        </h3>

        {recentExpenses.length === 0 ? (
          <p className="text-gray-500">
            No expenses added yet.
          </p>
        ) : (
          recentExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex justify-between border-b py-3"
            >
              <div>
                <h4 className="font-semibold">
                  {expense.title}
                </h4>
                <p className="text-sm text-gray-500">
                  {expense.category} | {expense.date}
                </p>
              </div>

              <p className="font-bold text-red-600">
                ₹{expense.amount}
              </p>
            </div>
          ))
        )}

      </div>
     <ExpensePieChart />

    </div>
  );
};

export default Dashboard;
