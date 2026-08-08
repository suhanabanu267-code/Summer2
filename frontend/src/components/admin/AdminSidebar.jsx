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
    `flex items-center gap-3 px-5 py-4 rounded-2xl font-medium transition-all ${
      isActive
        ? "bg-[#3C83F6] text-white shadow-lg"
        : "text-[#50556B] hover:bg-white hover:shadow-md"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-[#E5E7F6] px-5 py-8">
      <h1 className="text-3xl font-bold text-[#3C83F6] mb-10 px-2">
        Admin Panel
      </h1>

      <nav className="flex flex-col gap-4">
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
          className="flex items-center gap-3 px-5 py-4 rounded-2xl text-red-600 hover:bg-white hover:shadow-md transition-all mt-6"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </aside>
  );
}

export default AdminSidebar;