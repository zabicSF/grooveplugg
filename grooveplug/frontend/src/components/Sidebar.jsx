import React from "react";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sb">
      <div className="sb__logo">GroovePlug</div>

      <nav className="sb__nav">
        <a href="/" className="sb__link sb__link--active">
          <span>🏠</span> Home
        </a>
        <a href="/provinces" className="sb__link">
          <span>🗺️</span> Provinces
        </a>
        <a href="/premium" className="sb__link">
          <span>💎</span> Premium
        </a>
        <a href="/events" className="sb__link">
          <span>🎫</span> All Events
        </a>
      </nav>

      <div className="sb__footer">
        <a href="/login" className="sb__cta">Login</a>
        <a href="/promote" className="sb__cta sb__cta--primary">Promote</a>
      </div>
    </aside>
  );
}
