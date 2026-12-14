import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";

function App() {

  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prevExpenses) => [
      ...prevExpenses,
      expense
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-purple-700 mb-8">
        Expense Tracker
      </h1>

      <div className="max-w-xl mx-auto">

        <ExpenseForm onAddExpense={addExpense} />

        <div className="mt-8 bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-xl font-bold mb-4">
            Expense History
          </h2>

          {expenses.length === 0 ? (
            <p className="text-gray-500">
              No expenses added yet.
            </p>
          ) : (
            expenses.map((expense) => (
              <div
                key={expense.id}
                className="flex justify-between border-b py-3"
              >
                <div>
                  <h3 className="font-semibold">
                    {expense.title}
                  </h3>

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

      </div>
    </div>
  );
}

export default App;