import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState("user");
  const [loading, setLoading] = useState(true);

  // Register
  const register = async (name, email, password) => {
    const [first_name, ...last] = name.trim().split(" ");

    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        first_name,
        last_name: last.join(" ") || "",
        email,
        password,
        confirm_password: password,
        accept_terms: true,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || "Registration failed");
    }

    return "user";
  };

  // Login
  const login = async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || "Login failed");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setCurrentUser(data.user);
    setUserRole(data.user.role);

    return data.user.role;
  };

  // Google Login
  const loginWithGoogle = async () => {
    throw new Error("Google Login is not implemented yet.");
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setCurrentUser(null);
    setUserRole("user");
  };

  // Keep user logged in after refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      const parsedUser = JSON.parse(user);

      setCurrentUser(parsedUser);
      setUserRole(parsedUser.role || "user");
    }

    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userRole,
        loading,
        login,
        register,
        loginWithGoogle,
        logout,
        isLoggedIn: !!currentUser,
        isAdmin: userRole === "admin",
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}