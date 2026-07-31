import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineXMark } from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";

function LoginPopup({ isDarkMode, onClose }) {
  const { login, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };



  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setError("");
  };



  const switchMode = () => {
    resetForm();
    setIsRegister(!isRegister);
  };



  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      if (!form.email || !form.password) {
        throw new Error(
          "Email and password are required."
        );
      }



      // REGISTER
      if (isRegister) {

        if (!form.name) {
          throw new Error(
            "Full name is required."
          );
        }


        if (form.password.length < 6) {
          throw new Error(
            "Password must be at least 6 characters."
          );
        }


        if (
          form.password !== form.confirmPassword
        ) {
          throw new Error(
            "Passwords do not match."
          );
        }



        await register(
          form.name,
          form.email,
          form.password
        );


        alert(
          "Registration successful. Please login."
        );


        resetForm();
        setIsRegister(false);

        return;
      }




      // LOGIN
      const userRole = await login(
        form.email,
        form.password
      );



      resetForm();
      onClose();



      // REDIRECT BASED ON ROLE

      if (userRole === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }



    } catch (err) {

      setError(
        err.message || "Something went wrong."
      );

    } finally {

      setLoading(false);

    }
  };




  return (
    <div
      className={`absolute top-16 right-0 w-[380px] rounded-3xl shadow-2xl z-50 overflow-hidden ${
        isDarkMode
          ? "bg-[#1F2937]"
          : "bg-white"
      }`}
    >

      {/* Header */}

      <div className="flex justify-between items-center px-6 py-5 border-b">

        <div>

          <h2
            className={`text-xl font-bold ${
              isDarkMode
                ? "text-white"
                : "text-[#37107A]"
            }`}
          >
            {
              isRegister
                ? "Create Account"
                : "Welcome Back"
            }
          </h2>


          <p className="text-sm text-gray-500">
            {
              isRegister
                ? "Join Net Mirror"
                : "Login to continue"
            }
          </p>

        </div>


        <button onClick={onClose}>
          <HiOutlineXMark size={24} />
        </button>

      </div>





      {/* Body */}

      <div className="p-6">


        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-100 text-red-600 text-sm">
            {error}
          </div>
        )}



        {isRegister && (

          <input
            className="input-style"
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

        )}





        <input
          className="input-style"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />





        <input
          className="input-style"
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />





        {isRegister && (

          <input
            className="input-style"
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

        )}






        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-4 h-12 rounded-xl bg-gradient-to-r from-[#3C83F6] to-[#735DFF] text-white font-semibold"
        >

          {
            loading
              ? "Please wait..."
              : isRegister
              ? "Create Account"
              : "Login"
          }

        </button>



        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        <button
          type="button"
          onClick={loginWithGoogle}
          className="w-full h-12 rounded-xl border border-gray-300 flex items-center justify-center gap-2 font-semibold text-gray-700 hover:bg-gray-50"
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l6-6C34.5 5.1 29.5 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.8-.4-3.5z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l6-6C34.5 5.1 29.5 3 24 3 16.3 3 9.6 7.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 45c5.4 0 10.3-2.1 14-5.5l-6.5-5.5C29.4 35.9 26.8 37 24 37c-5.3 0-9.7-3.1-11.3-7.6l-6.6 5.1C9.6 41.7 16.3 45 24 45z"/>
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.5 5.5C41.6 35.8 45 30.4 45 24c0-1.4-.1-2.8-.4-3.5z"/>
          </svg>
          Continue with Google
        </button>



        <p className="text-center mt-5 text-sm text-gray-500">

          {
            isRegister
              ? "Already have an account?"
              : "Don't have an account?"
          }


          <button
            onClick={switchMode}
            className="ml-2 text-[#3C83F6] font-semibold"
          >

            {
              isRegister
                ? "Login"
                : "Register"
            }

          </button>

        </p>


      </div>


    </div>
  );
}


export default LoginPopup;