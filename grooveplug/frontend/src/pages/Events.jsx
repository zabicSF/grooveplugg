// src/pages/Events.jsx
import React, { useState, useEffect } from "react";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/events/")
      .then((res) => res.json())
      .then(setEvents);
  }, []);

  return (
    <div>
      <h2>Events</h2>
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            <strong>{e.title}</strong> @ {e.location} on{" "}
            {new Date(e.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Events;
