import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ title = "Fastor", back = false }) {
  const navigate = useNavigate();
  const isDark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200/70 dark:border-gray-800/70 bg-white/70 dark:bg-gray-900/60 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3">
        {back ? (
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Back"
          >
            ⟵
          </button>
        ) : (
          <div className="w-8" />
        )}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <img src="/logo.png" alt="logo" className="h-7 w-auto select-none" />
          <h1 className="text-lg font-semibold truncate">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand to-rose-500">{title}</span>
          </h1>
        </div>
        <button
          onClick={toggleTheme}
          className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {isDark ? "☀️" : "🌙"}
        </button>
        <button
          onClick={() => {
            localStorage.removeItem("isAuthenticated");
            navigate("/login", { replace: true });
          }}
          className="ml-2 text-sm text-red-600 hover:text-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
