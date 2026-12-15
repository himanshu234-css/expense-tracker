
const Dashboard = ({ expenses }) => {
  const totalAmount = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Expenses</p>
          <h3 className="text-3xl font-bold text-purple-700">
            {expenses.length}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Amount</p>
          <h3 className="text-3xl font-bold text-red-600">
            ₹{totalAmount}
          </h3>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h3 className="text-xl font-bold mb-4">
          Recent Expenses
        </h3>

        {expenses.length === 0 ? (
          <p className="text-gray-500">
            No expenses added yet.
          </p>
        ) : (
          expenses.slice(-3).reverse().map((expense) => (
            <div
              key={expense.id}
              className="flex justify-between border-b py-3"
            >
              <div>
                <p className="font-semibold">{expense.title}</p>
                <p className="text-sm text-gray-500">
                  {expense.category}
                </p>
              </div>

              <p className="font-bold text-red-600">
                ₹{expense.amount}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
