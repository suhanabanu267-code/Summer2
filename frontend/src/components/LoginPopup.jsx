import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineXMark } from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";

function LoginPopup({ isDarkMode, onClose }) {
  const { login, register } = useAuth();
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