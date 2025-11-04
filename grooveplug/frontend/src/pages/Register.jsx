// src/pages/Register.jsx
import React, { useState } from "react";
import api from "../api";

export default function Register({ onRegistered }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      await api.post("/auth/register", {
        email: form.email,
        password: form.password,
        full_name: form.name,
      });
      alert("Registered successfully!");
      onRegistered();
    } catch (err) {
      console.error(err);
      alert("Registration failed!");
    }
  };

  return (
    <div className="bg-[#121212]/80 border border-gray-800 backdrop-blur p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-3">
      <h2 className="text-2xl font-semibold mb-2">Create Account</h2>
      <input
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
        className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
      />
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
        onClick={register}
        className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white py-2 rounded-full font-semibold hover:scale-105 transition"
      >
        Register
      </button>
      <p className="text-gray-400 text-sm text-center">
        Already have an account?{" "}
        <span
          className="text-fuchsia-400 cursor-pointer"
          onClick={onRegistered}
        >
          Log in
        </span>
      </p>
    </div>
  );
}
