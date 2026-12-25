
import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";

const Expenses = () => {
  const { expenses, deleteExpense } = useExpense();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExpenses = expenses.filter((expense) =>
    expense.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-2xl font-bold mb-6">
        Expense History
      </h2>

      <input
        type="text"
        placeholder="Search expenses by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6"
      />

      {filteredExpenses.length === 0 ? (
        <p className="text-gray-500">
          {expenses.length === 0
            ? "No expenses added yet."
            : "No matching expenses found."}
        </p>
      ) : (
        filteredExpenses.map((expense) => (
          <div
            key={expense.id}
            className="flex flex-wrap justify-between items-center gap-3 border-b py-4"
          >

            <div>
              <h3 className="font-semibold">
                {expense.title}
              </h3>

              <p className="text-sm text-gray-500">
                {expense.category} | {expense.date}
              </p>
            </div>

            <div className="flex items-center gap-4">

              <p className="font-bold text-red-600">
                ₹{expense.amount}
              </p>

              <button
                onClick={() => deleteExpense(expense.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
};

export default Expenses;
