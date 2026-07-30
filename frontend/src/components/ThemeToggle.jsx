import { useState, useEffect } from "react";
import { HiSun, HiMoon } from "react-icons/hi2";

export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    if (isDarkMode) {
      root.style.setProperty("--color-primary", "#10b981");
      root.style.setProperty("--color-secondary", "#34d399");

      document.body.classList.add("dark");
    } else {
      root.style.setProperty("--color-primary", "#016630");
      root.style.setProperty("--color-secondary", "#10b981");

      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <button
      onClick={() => setIsDarkMode(!isDarkMode)}
      className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition"
    >
      {isDarkMode ? (
        <HiSun size={20} className="text-yellow-500" />
      ) : (
        <HiMoon size={20} className="text-slate-700" />
      )}
    </button>
  );
}