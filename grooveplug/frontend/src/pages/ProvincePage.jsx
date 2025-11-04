// src/pages/ProvincePage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";

/**
 * Full ProvincePage.jsx (complete file)
 * - 27 mock events (3 per province)
 * - Banner carousel fixed: uses <img> + object-fit:cover so images fill the banner properly
 * - Right rail auto-scroll sponsors
 * - Light modal for details + map preview
 * - "Take Me There" opens a map modal with link to Google Directions
 *
 * Notes:
 * - Put event images at: public/images/events/1.png ... public/images/events/27.png
 * - This file is self-contained for frontend UX. If you later fetch from API,
 *   replace the mock `eventsByProvince` with fetch logic, keeping UI intact.
 */

/* ========= 27 Mock Events ========= */
const eventsByProvince = {
  "free-state": [
    { id: 1,  title: "Bloem Gin Festival",       date: "Sat, Sep 6 • 12:00",  location: "Memories 4 Ever, Bloemfontein", lat:-29.1183, lng:26.2294, image:"/images/events/1.png" },
    { id: 2,  title: "Dala Dinner",              date: "Sat, Oct 25 • 14:00", location: "Aliwal St, Bloemfontein",       lat:-29.1188, lng:26.2310, image:"/images/events/2.png" },
    { id: 3,  title: "FillUp Toyota Stadium",    date: "Sat, Dec 6 • 14:00",  location: "Toyota Stadium",                lat:-29.1128, lng:26.2101, image:"/images/events/3.png" },
  ],
  gauteng: [
    { id: 4,  title: "Braam Street Party",       date: "Fri, Aug 29 • 20:00", location: "Braamfontein, Joburg",           lat:-26.1944, lng:28.0341, image:"/images/events/4.png" },
    { id: 5,  title: "Amapiano Block Fest",      date: "Sat, Sep 13 • 18:00", location: "Maboneng, Joburg",               lat:-26.2058, lng:28.0578, image:"/images/events/5.png" },
    { id: 6,  title: "Soweto Summer Jam",        date: "Sun, Nov 23 • 14:00", location: "Orlando Stadium, Soweto",        lat:-26.2340, lng:27.9102, image:"/images/events/6.png" },
  ],
  "western-cape": [
    { id: 7,  title: "Cape Town Wine & Groove",  date: "Sat, Sep 20 • 13:00", location: "Green Point, Cape Town",         lat:-33.9060, lng:18.4071, image:"/images/events/7.png" },
    { id: 8,  title: "Clifton Sunset Sessions",  date: "Sun, Oct 12 • 17:00", location: "Clifton Beach",                  lat:-33.9406, lng:18.3766, image:"/images/events/8.png" },
    { id: 9,  title: "Long Street Party Crawl",  date: "Sat, Nov 15 • 20:00", location: "Long Street, Cape Town",         lat:-33.9248, lng:18.4141, image:"/images/events/9.png" },
  ],
  kzn: [
    { id:10,  title: "Durban Beach Bash",        date: "Sat, Sep 27 • 15:00", location: "South Beach, Durban",            lat:-29.8579, lng:31.0456, image:"/images/events/10.png" },
    { id:11,  title: "KZN Amapiano Nights",      date: "Fri, Oct 17 • 21:00", location: "Florida Rd, Durban",             lat:-29.8322, lng:31.0218, image:"/images/events/11.png" },
    { id:12,  title: "Shisanyama Sunday",        date: "Sun, Nov 2 • 13:00",  location: "Umlazi - Max's Lifestyle",       lat:-29.9728, lng:30.9136, image:"/images/events/12.png" },
  ],
  limpopo: [
    { id:13,  title: "Limpopo Spring Fest",      date: "Sat, Sep 13 • 16:00", location: "Polokwane Cricket Ground",       lat:-23.9045, lng:29.4689, image:"/images/events/13.png" },
    { id:14,  title: "Venda Heritage Night",     date: "Fri, Oct 10 • 18:00", location: "Thohoyandou Stadium",            lat:-22.9560, lng:30.4540, image:"/images/events/14.png" },
    { id:15,  title: "Bolobedu Music Vibes",     date: "Sat, Nov 22 • 20:00", location: "Ga-Modjadji, Limpopo",           lat:-23.6449, lng:30.2139, image:"/images/events/15.png" },
  ],
  mpumalanga: [
    { id:16,  title: "Nelspruit Summer Party",   date: "Sat, Sep 6 • 17:00",  location: "Mbombela Stadium, Nelspruit",    lat:-25.4926, lng:31.3259, image:"/images/events/16.png" },
    { id:17,  title: "Bushveld Deep House",      date: "Sun, Oct 19 • 14:00", location: "White River",                    lat:-25.3336, lng:31.0167, image:"/images/events/17.png" },
    { id:18,  title: "Siyavaya Groove Fest",     date: "Sat, Nov 15 • 19:00", location: "Ermelo",                         lat:-26.5333, lng:29.9833, image:"/images/events/18.png" },
  ],
  "north-west": [
    { id:19,  title: "Mahikeng Culture Night",   date: "Sat, Sep 27 • 16:00", location: "Mmabatho Stadium",               lat:-25.8393, lng:25.6070, image:"/images/events/19.png" },
    { id:20,  title: "Sun City Beach Party",     date: "Sat, Oct 11 • 12:00", location: "Sun City Resort",                lat:-25.3473, lng:27.0991, image:"/images/events/20.png" },
    { id:21,  title: "Kasi Vibes Festival",      date: "Sun, Nov 16 • 15:00", location: "Brits",                          lat:-25.6347, lng:27.7802, image:"/images/events/21.png" },
  ],
  "northern-cape": [
    { id:22,  title: "Kimberley Diamond Fest",   date: "Sat, Sep 20 • 14:00", location: "Big Hole Grounds",               lat:-28.7373, lng:24.7639, image:"/images/events/22.png" },
    { id:23,  title: "NC Heritage Bash",         date: "Fri, Oct 24 • 18:00", location: "Upington Stadium",               lat:-28.4572, lng:21.2420, image:"/images/events/23.png" },
    { id:24,  title: "Desert Music Festival",    date: "Sat, Nov 29 • 17:00", location: "Kalahari",                        lat:-26.9833, lng:20.7333, image:"/images/events/24.png" },
  ],
  "eastern-cape": [
    { id:25,  title: "East London Groove Fest",  date: "Sat, Sep 6 • 18:00",  location: "Buffalo City Stadium",           lat:-32.9760, lng:27.9210, image:"/images/events/25.png" },
    { id:26,  title: "Mthatha Summer Heat",      date: "Fri, Oct 18 • 16:00", location: "Mthatha Stadium",                lat:-31.5889, lng:28.7840, image:"/images/events/26.png" },
    { id:27,  title: "PE Beach Carnival",        date: "Sun, Nov 30 • 12:00", location: "Kings Beach, Gqeberha",          lat:-33.9721, lng:25.6525, image:"/images/events/27.png" },
  ],
};

/* Helpers */
const slugToPretty = (slug = "") =>
  slug
    .replace(/-/g, " ")
    .replace(/\b(kzn|KZN)\b/, "KwaZulu-Natal")
    .replace(/\bwc\b/i, "Western Cape")
    .replace(/\bfs\b/i, "Free State")
    .replace(/\bnw\b/i, "North West")
    .replace(/\b(northern|western|eastern) cape/i, (m) =>
      m.replace(/\b\w/g, (c) => c.toUpperCase())
    )
    .replace(/\b\w/g, (c) => c.toUpperCase());

const googleDirections = (lat, lng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${lat},${lng}`
  )}&travelmode=driving`;

/* Lightweight Modal (pure React, no deps) */
function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="document"
      >
        <button className="modal-close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        {title ? <div className="modal-title">{title}</div> : null}
        <div className="modal-body">{children}</div>
        {footer ? <div className="modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

export default function ProvincePage() {
  const { provinceSlug } = useParams();
  const slug = (provinceSlug || "").toLowerCase();
  const events = eventsByProvince[slug] || [];

  /* Banner items → first 3 events */
  const banners = useMemo(
    () => events.slice(0, 3).map((e) => ({ id: e.id, title: e.title, image: e.image })),
    [events]
  );

  /* Banner rotation */
  const [bIndex, setBIndex] = useState(0);
  useEffect(() => {
    setBIndex(0); // reset when province changes
  }, [slug]);
  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => {
      setBIndex((i) => (i + 1) % banners.length);
    }, 4500);
    return () => clearInterval(t);
  }, [banners]);

  const prevBanner = () =>
    setBIndex((i) => (i - 1 + banners.length) % banners.length);
  const nextBanner = () => setBIndex((i) => (i + 1) % banners.length);

  /* Modals state */
  const [detailEvent, setDetailEvent] = useState(null);
  const [mapEvent, setMapEvent] = useState(null);

  /* Right-rail advertisers (auto scroll) */
  const sponsors = [
    { id: "s1", name: "Uber – Get to the Groove Safe", href: "#" },
    { id: "s2", name: "Heineken – Enjoy Responsibly", href: "#" },
    { id: "s3", name: "Spotify – Party Playlists", href: "#" },
    { id: "s4", name: "KFC – Late Night Crunch", href: "#" },
    { id: "s5", name: "Bolt – Ride Smart", href: "#" },
  ];
  const railTrack = [...sponsors, ...sponsors]; // duplicate for seamless loop

  /* CSS (keeps your previous look, banner uses <img> for better object-fit) */
  const css = `
    :root {
      --bg: #0b0b0c;
      --panel: #111216;
      --muted: #9ca3af;
      --text: #f8fafc;
      --line: #1f1f23;
      --accent: #7c3aed;  /* GroovePlug purple */
      --accent-2: #3b82f6; /* blue for chips if needed */
      --railBg: #0f0f11;
    }
    * { box-sizing: border-box; }
    body { background: var(--bg); color: var(--text); margin: 0; font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial; }

    /* 3-column: left nav / main / right rail */
    .gp-wrap { min-height: 100vh; display: grid; grid-template-columns: 280px 1fr 260px; }

    /* LEFT SIDEBAR */
    .gp-left {
      background: #0f0f11;
      border-right: 1px solid var(--line);
      padding: 20px;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }
    .gp-logo { font-weight: 800; font-size: 20px; margin-bottom: 12px; display:block; }
    .gp-search { width: 100%; padding: 10px; border-radius: 10px; background:#141416; border:1px solid var(--line); color:var(--text); margin-bottom:16px; }
    .gp-link { display:block; color:var(--text); padding:10px; border-radius:8px; text-decoration:none; margin-bottom:6px; background:transparent; }
    .gp-link:hover { background:#171719; }
    .gp-create { display:block; background:var(--accent); color:white; border:none; padding:10px; width:100%; border-radius:10px; font-weight:700; margin-top:10px; cursor:pointer; }
    .gp-cats { margin-top:16px; color:var(--muted); font-size:13px; }

    /* MAIN */
    .gp-main { padding: 24px; background: linear-gradient(180deg, rgba(255,255,255,0.01), transparent); min-height:100vh; }
    .gp-crumbs { display:flex; gap:8px; align-items:center; margin-bottom:10px; }
    .gp-title { font-size:28px; font-weight:800; margin-bottom:6px; }
    .gp-sub { color:var(--muted); margin-bottom:18px; }

    /* Banner carousel (FIXED using img object-fit) */
    .gp-banner {
      position:relative;
      border-radius:14px;
      overflow:hidden;
      margin-bottom:20px;
      height:320px;
      background:#141416;
      isolation:isolate;
    }
    .gp-banner .bg {
      position:absolute;
      inset:0;
      opacity:0;
      transition:opacity .6s ease;
      z-index:1;
      display:flex;
      align-items:stretch;
      justify-content:stretch;
    }
    .gp-banner .bg.active { opacity:1; }
    .gp-banner .bg-img {
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      transform: translateZ(0); /* helps repaint/avoid bleeding on some browsers */
    }
    .gp-banner .overlay {
      position:absolute; left:20px; bottom:20px;
      background:linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.65));
      padding:16px; border-radius:8px; max-width:70%;
      z-index:2;
    }
    .gp-banner .overlay h2 { margin:0; font-size:20px; font-weight:800; }

    .gp-banner .controls {
      position:absolute; top:50%; transform:translateY(-50%);
      left:10px; right:10px; display:flex; justify-content:space-between;
      pointer-events:none; z-index:3;
    }
    .gp-banner .controls button {
      pointer-events:all; border:none; background:rgba(0,0,0,0.45);
      color:white; padding:8px 10px; border-radius:999px; cursor:pointer;
    }

    .gp-dots {
      position:absolute; left:0; right:0; bottom:10px;
      display:flex; gap:6px; justify-content:center; z-index:3;
    }
    .gp-dot { width:8px; height:8px; border-radius:50%; background:#ffffff40; }
    .gp-dot.active { background:#fff; }

    /* Chips */
    .gp-chips { display:flex; gap:8px; margin-bottom:18px; flex-wrap:wrap; }
    .chip { background:#131314; border:1px solid var(--line); color:var(--muted); padding:8px 12px; border-radius:999px; font-size:13px; }

    /* Event row (FB-like) */
    .gp-row { display:flex; gap:16px; overflow-x:auto; padding-bottom:12px; scroll-snap-type: x mandatory; }
    .gp-row::-webkit-scrollbar { height:10px; }
    .event-card { flex:0 0 360px; background:var(--panel); border:1px solid var(--line); border-radius:12px; overflow:hidden; scroll-snap-align:start; transition: transform .15s ease, box-shadow .15s ease; }
    .event-card:hover { transform:translateY(-4px); box-shadow:0 12px 30px rgba(0,0,0,0.6); }
    .event-cover { height:170px; background-size:cover; background-position:center; }
    .event-body { padding:12px; }
    .event-date { color:var(--muted); font-size:13px; margin-bottom:6px; }
    .event-title { font-weight:700; font-size:16px; margin-bottom:6px; line-height:1.2; color:var(--text); }
    .event-loc { color:#d9d9d9; font-size:13px; margin-bottom:8px; }
    .event-actions { display:flex; gap:8px; }
    .btn { flex:1; padding:10px; border-radius:8px; border:1px solid var(--line); background:#141416; color:var(--text); cursor:pointer; font-weight:700; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }

    /* RIGHT RAIL (auto-scrolling sponsors) */
    .gp-right { background: var(--railBg); border-left: 1px solid var(--line); padding:16px; position: sticky; top:0; height:100vh; overflow:hidden; }
    .rail-title { font-weight:800; font-size:16px; margin-bottom:10px; }
    .rail-window { height: calc(100vh - 70px); overflow:hidden; mask-image: linear-gradient(to bottom, transparent 0, black 20px, black calc(100% - 20px), transparent 100%); }
    .rail-track { display:flex; flex-direction:column; gap:10px; animation: railScroll 18s linear infinite; }
    @keyframes railScroll {
      0%   { transform: translateY(0); }
      100% { transform: translateY(-50%); }
    }
    .rail-card { background:#16171b; border:1px solid var(--line); border-radius:12px; padding:12px; color:#eaeaea; }
    .rail-card strong { color:#fff; }

    /* Modal */
    .modal-backdrop { position:fixed; inset:0; background:rgba(0,0,0,.65); display:flex; align-items:center; justify-content:center; padding:20px; z-index:50; }
    .modal-panel { width:min(860px, 96vw); background:#0f1013; border:1px solid var(--line); border-radius:14px; overflow:hidden; position:relative; }
    .modal-close { position:absolute; right:10px; top:6px; width:36px; height:36px; border-radius:999px; background:#181a1f; border:1px solid var(--line); color:#fff; font-size:20px; cursor:pointer; }
    .modal-title { font-weight:800; font-size:18px; padding:12px 16px; border-bottom:1px solid var(--line); }
    .modal-body { padding:14px 16px; }
    .modal-footer { padding:12px 16px; border-top:1px solid var(--line); display:flex; gap:8px; justify-content:flex-end; }
    .detail-grid { display:grid; grid-template-columns: 1fr 1fr; gap:14px; }
    .detail-cover { width:100%; height:260px; background:#181a1f; background-size:cover; background-position:center; border-radius:10px; border:1px solid var(--line); }
    .detail-info { font-size:14px; color:#d9d9d9; }
    .map-iframe { width:100%; height:320px; border:0; border-radius:10px; }

    /* Responsive */
    @media (max-width: 1100px) {
      .gp-wrap { grid-template-columns: 260px 1fr; }
      .gp-right { display:none; }
    }
    @media (max-width: 980px) {
      .gp-wrap { grid-template-columns: 1fr; }
      .gp-left { position:relative; height:auto; width:100%; border-right:none; border-bottom:1px solid var(--line); }
      .gp-banner { height:220px; }
      .event-card { flex:0 0 320px; }
    }
  `;

  return (
    <div style={{ background: "var(--bg)" }}>
      <style>{css}</style>

      <div className="gp-wrap">
        {/* LEFT SIDEBAR */}
        <aside className="gp-left" aria-label="Left Sidebar">
          <div className="gp-logo">GroovePlug</div>
          <input className="gp-search" placeholder="Search events..." aria-label="Search events" />
          <nav>
            <Link to="/" className="gp-link">🏠 Home</Link>
            <a className="gp-link" href="#your-events">🎟️ Your Events</a>
            <a className="gp-link" href="#notifications">🔔 Notifications</a>
            <button className="gp-create">+ Create new event</button>
          </nav>

          <div className="gp-cats">
            <div style={{ marginTop: 14, marginBottom: 8, color: "var(--muted)", fontSize: 13 }}>Categories</div>
            <div>🎵 Classics</div>
            <div>😂 Comedy</div>
            <div>🧵 Crafts</div>
            <div>🕺 Dance</div>
            <div>🍹 Drinks</div>
            <div>🏋️ Fitness & Workouts</div>
            <div>🍔 Foods</div>
            <div>🎮 Games</div>
            <div>🌱 Gardening</div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="gp-main">
          <div className="gp-crumbs">
            <Link to="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "var(--muted)" }}> / </span>
            <span style={{ color: "var(--muted)" }}>{slugToPretty(slug)}</span>
          </div>

          <h1 className="gp-title">{slugToPretty(slug)} Events</h1>
          <div className="gp-sub">Discover events happening across the province. Click “Take Me There” for directions.</div>

          {/* Banner */}
          {banners.length > 0 && (
            <div className="gp-banner" role="region" aria-label="Province banner">
              {banners.map((b, i) => (
                <div
                  key={b.id}
                  className={`bg ${i === bIndex ? "active" : ""}`}
                  aria-hidden={i === bIndex ? "false" : "true"}
                >
                  {/* IMG used to ensure object-fit:cover cropping (fixes edges leaking) */}
                  <img className="bg-img" src={b.image} alt={b.title} />
                </div>
              ))}

              <div className="overlay">
                <h2>{banners[bIndex]?.title}</h2>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>{slugToPretty(slug)}</div>
              </div>

              <div className="gp-banner controls">
                <button aria-label="prev banner" onClick={prevBanner}>‹</button>
                <button aria-label="next banner" onClick={nextBanner}>›</button>
              </div>

              <div className="gp-dots">
                {banners.map((_, i) => (
                  <div key={i} className={`gp-dot ${i === bIndex ? "active" : ""}`} />
                ))}
              </div>
            </div>
          )}

          {/* chips/filters */}
          <div className="gp-chips">
            <div className="chip">📍 My location</div>
            <div className="chip">📅 Any date</div>
            <div className="chip">🎟️ Tickets</div>
            <div className="chip">⭐ Premier</div>
          </div>

          {/* Horizontal events row */}
          <section aria-labelledby="province-events">
            <h2 id="province-events" style={{ marginTop: 14, marginBottom: 12, fontSize: 18 }}>Featured events</h2>

            {events.length === 0 ? (
              <div style={{ color: "var(--muted)" }}>No events yet for this province.</div>
            ) : (
              <div className="gp-row" role="list">
                {events.map((ev) => (
                  <article key={ev.id} className="event-card" role="listitem">
                    <div
                      className="event-cover"
                      style={{ backgroundImage: `url(${ev.image})` }}
                      aria-hidden="true"
                      onClick={() => setDetailEvent(ev)}
                    />
                    <div className="event-body">
                      <div className="event-date">{ev.date}</div>
                      <div className="event-title">{ev.title}</div>
                      <div className="event-loc">{ev.location}</div>

                      <div className="event-actions">
                        <button className="btn btn-primary" onClick={() => setMapEvent(ev)}>
                          🚗 Take Me There
                        </button>
                        <button className="btn" onClick={() => setDetailEvent(ev)}>
                          ℹ️ Details
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>

        {/* RIGHT RAIL */}
        <aside className="gp-right" aria-label="Sponsored">
          <div className="rail-title">Sponsored</div>
          <div className="rail-window">
            <div className="rail-track">
              {railTrack.map((ad, i) => (
                <a key={`${ad.id}-${i}`} className="rail-card" href={ad.href}>
                  <strong>{ad.name.split(" – ")[0]}</strong>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>
                    {ad.name.split(" – ")[1] || "Sponsored"}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Event Detail Modal */}
      <Modal
        open={!!detailEvent}
        onClose={() => setDetailEvent(null)}
        title={detailEvent ? detailEvent.title : ""}
        footer={
          detailEvent ? (
            <>
              <button className="btn" onClick={() => setDetailEvent(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => { setMapEvent(detailEvent); setDetailEvent(null); }}>
                🚗 Take Me There
              </button>
            </>
          ) : null
        }
      >
        {detailEvent && (
          <div className="detail-grid">
            <div
              className="detail-cover"
              style={{ backgroundImage: `url(${detailEvent.image})` }}
            />
            <div className="detail-info">
              <div style={{ marginBottom: 8 }}>
                <strong>Date:</strong> {detailEvent.date}
              </div>
              <div style={{ marginBottom: 8 }}>
                <strong>Location:</strong> {detailEvent.location}
              </div>
              <div style={{ marginBottom: 8, color: "var(--muted)" }}>
                GroovePlug brings you the most exciting vibes in {slugToPretty(slug)}.  
                Tap “Take Me There” for driving directions.
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Map Preview Modal */}
      <Modal
        open={!!mapEvent}
        onClose={() => setMapEvent(null)}
        title="Preview Route"
        footer={
          mapEvent ? (
            <>
              <button className="btn" onClick={() => setMapEvent(null)}>Cancel</button>
              <a
                className="btn btn-primary"
                href={googleDirections(mapEvent.lat, mapEvent.lng)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Google Maps
              </a>
            </>
          ) : null
        }
      >
        {mapEvent && (
          <>
            <div style={{ marginBottom: 8, fontWeight: 700 }}>{mapEvent.title}</div>
            <div style={{ marginBottom: 10, color: "var(--muted)" }}>{mapEvent.location}</div>
            <iframe
              className="map-iframe"
              title="Map preview"
              src={`https://www.google.com/maps?q=${mapEvent.lat},${mapEvent.lng}&z=14&output=embed`}
              loading="lazy"
            />
            <div style={{ marginTop: 10, color: "var(--muted)", fontSize: 13 }}>
              Tip: after opening Google Maps, enable voice navigation for  
              “the 2000 meters, turn right” experience.
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
