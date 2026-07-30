import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";
import { MdMovie } from "react-icons/md";

import { useAuth } from "../../context/AuthContext";

function AdminSidebar() {
  const { logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-xl transition ${
      isActive
        ? "bg-[#3C83F6] text-white shadow-md"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-white shadow-xl p-6">
      <h1 className="text-3xl font-bold text-[#3C83F6] mb-10">
        Admin Panel
      </h1>

      <nav className="flex flex-col gap-3">
        <NavLink
          to="/admin"
          end
          className={linkClass}
        >
          <FaChartPie />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/movies"
          className={linkClass}
        >
          <MdMovie />
          Movies
        </NavLink>

        <NavLink
          to="/admin/users"
          className={linkClass}
        >
          <FaUsers />
          Users
        </NavLink>

        <button
          onClick={logout}
          className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-100 transition mt-6"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </aside>
  );
}

export default AdminSidebar;