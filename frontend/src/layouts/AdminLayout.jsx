import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import AdminSidebar from "../components/admin/AdminSidebar";

function AdminLayout() {
  const { loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading Admin Panel...
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex bg-[#dfe3f8]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;