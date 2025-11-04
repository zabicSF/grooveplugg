// src/pages/BrowseEvents.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import EventCard from "../components/EventCard";

export default function BrowseEvents({ onCreateEvent }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/events/browse");
        setEvents(res.data);
      } catch {
        alert("Failed to load events");
      }
    }
    load();
  }, []);

  return (
    <div className="text-center w-full max-w-5xl">
      <h2 className="text-3xl font-bold mb-6">
        Ready to <span className="text-fuchsia-500">Groove</span>?
      </h2>
      <button
        onClick={onCreateEvent}
        className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition mb-6"
      >
        + Create Event
      </button>
      <div className="events-grid">
        {events.length === 0 ? (
          <p className="text-gray-500">No events yet. Be the first!</p>
        ) : (
          events.map((event) => <EventCard key={event.id} event={event} />)
        )}
      </div>
    </div>
  );
}
