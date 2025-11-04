// src/components/EventFeed.jsx
import React, { useState } from "react";
import "../EventFeed.css";

export default function EventFeed({ events }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!events || events.length === 0) return <p>No events available.</p>;

  const currentEvent = events[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % events.length);
  };
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  return (
    <div className="event-feed">
      <div
        className="event-card"
        style={{ backgroundImage: `url(${currentEvent.image})` }}
      >
        <div className="event-overlay">
          <h2 className="event-title">{currentEvent.title}</h2>
          <p className="event-meta">
            {currentEvent.date} • {currentEvent.location}
          </p>

          <div className="event-actions">
            <button className="btn going">I’m Going ✅</button>
            <button
              className="btn share"
              onClick={() =>
                window.open(
                  `https://wa.me/?text=Check out ${currentEvent.title} on GroovePLUG!`,
                  "_blank"
                )
              }
            >
              Share 📲
            </button>
            <button className="btn rate">Rate 🔥</button>
          </div>

          <div className="event-nav">
            <button className="btn next" onClick={handlePrev}>
              ‹ Prev
            </button>
            <button className="btn next" onClick={handleNext}>
              Next ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
