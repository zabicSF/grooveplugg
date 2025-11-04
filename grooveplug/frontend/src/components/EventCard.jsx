// src/components/EventCard.jsx
import React from "react";

export default function EventCard({ event }) {
  return (
    <div className="event-card hover:scale-105 transition">
      <img
        src={event.image || `https://source.unsplash.com/random/400x200?party`}
        alt={event.title}
        className="event-img"
      />
      <div className="event-info">
        <h3 className="text-lg font-bold text-fuchsia-400">{event.title}</h3>
        <p className="text-gray-400">{event.location}</p>
        <p className="text-gray-500">{new Date(event.date).toLocaleString()}</p>
        {event.is_premium && (
          <div className="mt-2 text-xs text-yellow-400 font-semibold">
            ⭐ Premium Placement
          </div>
        )}
      </div>
    </div>
  );
}
