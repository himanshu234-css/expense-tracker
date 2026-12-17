
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import { useExpense } from "../context/ExpenseContext";

const AddExpense = () => {

  const { addExpense } = useExpense();

  const navigate = useNavigate();

  const handleAddExpense = (expense) => {
    addExpense(expense);

    navigate("/expenses");
  };

  return (
    <div className="max-w-xl mx-auto">

      <h2 className="text-2xl font-bold mb-6">
        Add New Expense
      </h2>

      <ExpenseForm onAddExpense={handleAddExpense} />

    </div>
  );
};

export default AddExpense;
