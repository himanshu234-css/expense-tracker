
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition ${
      isActive
        ? "bg-purple-600 text-white"
        : "text-gray-700 hover:bg-purple-100"
    }`;

  return (
    <nav className="bg-white shadow-md p-4 rounded-xl mb-8">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">

        <h1 className="text-xl font-bold text-purple-700">
          Expense Tracker
        </h1>

        <div className="flex flex-wrap gap-2">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/expenses" className={linkClass}>
            Expenses
          </NavLink>

          <NavLink to="/add-expense" className={linkClass}>
            Add Expense
          </NavLink>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
