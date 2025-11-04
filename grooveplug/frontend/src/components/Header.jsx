// src/components/Header.jsx
import React from "react";

export default function Header({ user, onLogout }) {
  return (
    <header className="w-full flex justify-between items-center max-w-5xl py-4">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
        GroovePLUG 🌌
      </h1>
      {user ? (
        <div className="flex items-center gap-3">
          <span className="text-fuchsia-400">
            Hi, {user.name || "Groovist"}!
          </span>
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 rounded-full font-semibold"
          >
            Logout
          </button>
        </div>
      ) : null}
    </header>
  );
}
