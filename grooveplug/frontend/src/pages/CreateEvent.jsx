// src/pages/CreateEvent.jsx
import React, { useState } from "react";
import api from "../api";

export default function CreateEvent({ onBack }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    date: "",
    is_premium: false,
    image: null,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) => setForm({ ...form, image: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please log in first");

      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));

      const res = await api.post("/events/create", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.status === 200) {
        setMessage("Event created successfully!");
        setForm({
          title: "",
          description: "",
          location: "",
          date: "",
          is_premium: false,
          image: null,
        });
      } else setMessage("Failed to create event.");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="bg-[#121212]/80 border border-gray-800 backdrop-blur p-6 rounded-2xl shadow-2xl w-full max-w-lg">
      <h2 className="text-2xl font-semibold mb-4">Create Event</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
          className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
        />
        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
          className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
        />
        <input
          name="date"
          type="datetime-local"
          value={form.date}
          onChange={handleChange}
          required
          className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
        />

        <label className="flex items-center gap-2 text-sm text-gray-300">
          <input
            type="checkbox"
            checked={form.is_premium}
            onChange={(e) => setForm({ ...form, is_premium: e.target.checked })}
          />
          Make this a <span className="text-yellow-400 font-semibold">Premium Event</span>
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="text-sm text-gray-400"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white py-2 rounded-full font-semibold hover:scale-105 transition"
        >
          Create Event
        </button>

        <button
          type="button"
          onClick={onBack}
          className="text-gray-400 hover:text-fuchsia-400 mt-2 text-sm"
        >
          ← Back to Browse
        </button>
      </form>

      {message && (
        <p className="text-fuchsia-400 font-medium text-center mt-4">
          {message}
        </p>
      )}
    </div>
  );
}
