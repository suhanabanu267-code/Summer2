import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

import { auth, googleProvider } from "../firebase/firebase";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Register with Email
  const handleRegister = async () => {
    if (!fullName || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(userCredential.user, {
        displayName: fullName,
      });

      alert("Account created successfully!");

      navigate("/");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Register with Google
  const handleGoogleRegister = async () => {
    try {
      setLoading(true);

      await signInWithPopup(auth, googleProvider);

      navigate("/");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#E0ECFF] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#37107A]">
            Create Account
          </h2>

          <p className="mt-2 text-gray-500">
            Join Net Mirror and start discovering movies.
          </p>
        </div>

        {/* Google Register */}
        <button
          onClick={handleGoogleRegister}
          disabled={loading}
          className="w-full h-12 rounded-xl border border-gray-300 flex items-center justify-center gap-3 hover:bg-gray-100 transition"
        >
          <FcGoogle size={24} />
          {loading ? "Please wait..." : "Continue with Google"}
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t"></div>

          <span className="mx-4 text-sm text-gray-500">
            OR
          </span>

          <div className="flex-1 border-t"></div>
        </div>

        {/* Full Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-[#3C83F6]"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-[#3C83F6]"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-[#3C83F6]"
        />

        {/* Register Button */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-[#3C83F6] to-[#735DFF] text-white font-semibold"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        {/* Login */}
        <button
          onClick={() => navigate("/login")}
          className="w-full mt-5 text-[#3C83F6] font-semibold"
        >
          Already have an account? Login
        </button>

      </div>
    </div>
  );
}

export default Register;