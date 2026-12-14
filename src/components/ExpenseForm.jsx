import {useState} from 'react'
const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid expense details");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
      date
    };

    onAddExpense(newExpense);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
  };



   return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-800">
        Add New Expense
      </h2>

      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded-lg"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border p-3 rounded-lg"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border p-3 rounded-lg"
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Education</option>
        <option>Entertainment</option>
        <option>Other</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full border p-3 rounded-lg"
      />

      <button
        type="submit"
        className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700"
      >
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;