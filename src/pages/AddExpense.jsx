
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";

const AddExpense = ({ onAddExpense }) => {

  const navigate = useNavigate();

  const handleAddExpense = (expense) => {
    onAddExpense(expense);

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
