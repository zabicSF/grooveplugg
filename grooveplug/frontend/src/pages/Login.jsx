// src/pages/Login.jsx
import React, { useState } from "react";
import api from "../api";

export default function Login({ onLogin, switchToRegister }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.access_token;
      const user = { name: form.email.split("@")[0], email: form.email };
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user, token);
    } catch {
      alert("Login failed!");
    }
  };

  return (
    <div className="bg-[#121212]/80 border border-gray-800 backdrop-blur p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-3">
      <h2 className="text-2xl font-semibold mb-2">Log in</h2>
      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
      />
      <button
        onClick={login}
        className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white py-2 rounded-full font-semibold hover:scale-105 transition"
      >
        Login
      </button>
      <p className="text-gray-400 text-sm text-center">
        No account?{" "}
        <span
          className="text-fuchsia-400 cursor-pointer"
          onClick={switchToRegister}
        >
          Register
        </span>
      </p>
    </div>
  );
}
