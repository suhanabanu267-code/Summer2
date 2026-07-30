import { useState } from "react";
import {
  HiOutlineFilm,
  HiMoon,
  HiSun,
  HiMagnifyingGlass,
} from "react-icons/hi2";
import { FaRegUser } from "react-icons/fa";

import { useMovies } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

import LoginPopup from "./LoginPopup";

function Header() {
  const {
    isDarkMode,
    setIsDarkMode,
    searchTerm,
    setSearchTerm,
  } = useMovies();

  const { currentUser, logout } = useAuth();

  const {
    showLoginPopup,
    openLoginPopup,
    closeLoginPopup,
  } = useUI();

  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="flex items-center justify-between px-10 py-8">

      {/* Logo */}
      <div
        className={`flex items-center gap-4 px-6 py-3 rounded-2xl shadow-md ${
          isDarkMode ? "bg-[#263449]" : "bg-white"
        }`}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3C83F6] to-[#735DFF] flex items-center justify-center">
          <HiOutlineFilm className="text-white text-2xl" />
        </div>

        <div>
          <h1
            className={`text-2xl font-bold ${
              isDarkMode ? "text-white" : "text-[#37107A]"
            }`}
          >
            Net Mirror
          </h1>

          <p
            className={`text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-500"
            }`}
          >
            Movie Recommendation
          </p>
        </div>
      </div>


      {/* Search */}
      <div
        className={`flex items-center w-[500px] h-14 px-5 rounded-full shadow-md ${
          isDarkMode ? "bg-[#263449]" : "bg-white"
        }`}
      >
        <HiMagnifyingGlass
          className={
            isDarkMode
              ? "text-gray-400"
              : "text-gray-500"
          }
        />

        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className={`ml-3 w-full bg-transparent outline-none ${
            isDarkMode
              ? "text-white"
              : "text-[#37107A]"
          }`}
        />
      </div>


      {/* Right Side */}
      <div className="flex items-center gap-4">


        {/* Theme Button */}
        <button
          onClick={() =>
            setIsDarkMode(!isDarkMode)
          }
          className={`w-14 h-14 rounded-full shadow-md flex items-center justify-center ${
            isDarkMode
              ? "bg-[#263449] text-yellow-400"
              : "bg-white text-slate-700"
          }`}
        >
          {isDarkMode ? (
            <HiSun size={22}/>
          ) : (
            <HiMoon size={22}/>
          )}
        </button>



        {/* User */}
        <div className="relative">

          {!currentUser ? (

            <button
              onClick={openLoginPopup}
              className={`w-14 h-14 rounded-full shadow-md flex items-center justify-center ${
                isDarkMode
                  ? "bg-[#263449]"
                  : "bg-white"
              }`}
            >
              <FaRegUser
                className={`text-lg ${
                  isDarkMode
                    ? "text-white"
                    : "text-[#3C83F6]"
                }`}
              />
            </button>

          ) : (

            <button
              onClick={() =>
                setShowMenu(!showMenu)
              }
              className="w-14 h-14 rounded-full overflow-hidden shadow-md"
            >

              {currentUser.photoURL ? (

                <img
                  src={currentUser.photoURL}
                  alt="user"
                  className="w-full h-full object-cover"
                />

              ) : (

                <div className="w-full h-full bg-gradient-to-br from-[#3C83F6] to-[#735DFF] flex items-center justify-center text-white font-bold">
                  {
                    currentUser.displayName
                      ? currentUser.displayName
                          .charAt(0)
                          .toUpperCase()
                      : "U"
                  }
                </div>

              )}

            </button>

          )}



          {/* Login Popup */}
          {showLoginPopup && !currentUser && (
            <LoginPopup
              isDarkMode={isDarkMode}
              onClose={closeLoginPopup}
            />
          )}



          {/* Profile Menu */}
          {showMenu && currentUser && (

            <div
              className={`absolute right-0 top-16 w-60 rounded-2xl shadow-xl z-50 ${
                isDarkMode
                  ? "bg-[#263449] text-white"
                  : "bg-white"
              }`}
            >

              <div className="p-5 border-b">

                <p className="font-semibold">
                  {
                    currentUser.displayName ||
                    "User"
                  }
                </p>

                <p className="text-sm text-gray-500">
                  {currentUser.email}
                </p>

              </div>


              <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
                Profile
              </button>


              <button className="w-full text-left px-5 py-3 hover:bg-gray-100">
                My Account
              </button>


              <button
                onClick={async()=>{

                  await logout();
                  setShowMenu(false);

                }}
                className="w-full text-left px-5 py-3 text-red-500"
              >
                Logout
              </button>


            </div>

          )}

        </div>


      </div>

    </header>
  );
}

export default Header;