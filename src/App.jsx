
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import AddExpense from "./pages/AddExpense";

function App() {

  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prevExpenses) => [
      ...prevExpenses,
      expense
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Dashboard expenses={expenses} />}
          />

          <Route
            path="/expenses"
            element={
              <Expenses
                expenses={expenses}
                onDeleteExpense={deleteExpense}
              />
            }
          />

          <Route
            path="/add-expense"
            element={
              <AddExpense onAddExpense={addExpense} />
            }
          />

        </Routes>

      </div>
    </div>
  );
}
export default App;
