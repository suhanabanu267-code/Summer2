import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import MovieDetails from "./pages/MovieDetails";

import AdminLayout from "./layouts/AdminLayout";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import Movies from "./pages/admin/Movies";
import Users from "./pages/admin/Users";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext";
import { UIProvider } from "./context/UIContext";



// Protect Admin Routes
function AdminRoute({ children }) {
  const { currentUser, userRole, loading } = useAuth();


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }


  if (!currentUser || userRole !== "admin") {
    return <Navigate to="/" replace />;
  }


  return children;
}




function AppRoutes() {
  return (
    <Routes>


      {/* ===========================
          USER ROUTES
      ============================ */}


      <Route
        path="/"
        element={<Dashboard filter="all" />}
      />


      <Route
        path="/watchlist"
        element={
          <Dashboard filter="watchlist" />
        }
      />


      <Route
        path="/watching"
        element={
          <Dashboard filter="watching" />
        }
      />


      <Route
        path="/favorites"
        element={
          <Dashboard filter="favorites" />
        }
      />


      <Route
        path="/movie/:id"
        element={<MovieDetails />}
      />




      {/* ===========================
          ADMIN ROUTES
      ============================ */}


      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >

        <Route
          index
          element={<AdminDashboard />}
        />


        <Route
          path="movies"
          element={<Movies />}
        />


        <Route
          path="users"
          element={<Users />}
        />

      </Route>



      {/* Unknown URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />


    </Routes>
  );
}




function App() {

  return (

    <BrowserRouter>

      <AuthProvider>

        <UIProvider>

          <MovieProvider>

            <AppRoutes />

          </MovieProvider>

        </UIProvider>

      </AuthProvider>

    </BrowserRouter>

  );

}


export default App;