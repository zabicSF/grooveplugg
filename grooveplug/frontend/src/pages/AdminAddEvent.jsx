// src/pages/AdminAddEvent.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const apiBase = import.meta.env.VITE_API_URL || "";

const provinces = [
  "eastern-cape","free-state","gauteng","kzn","limpopo",
  "mpumalanga","north-west","northern-cape","western-cape"
];

export default function AdminAddEvent() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    provinceSlug: "gauteng",
    city: "",
    venue: "",
    imageUrl: "",
    ticketLink: "",
    lat: "",
    lng: "",
    startTime: "",
    endTime: "",
    displayStart: "",
    displayEnd: "",
    featured: false,
    published: true,
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const payload = {
        ...form,
        lat: form.lat ? Number(form.lat) : null,
        lng: form.lng ? Number(form.lng) : null,
      };
      const res = await fetch(`${apiBase}/api/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed to save");
      const saved = await res.json();
      // Jump straight to province page
      nav(`/events/${saved.provinceSlug}`);
    } catch (e2) {
      setErr(e2.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  const input = {
    base: "width:100%;padding:10px;border-radius:10px;background:#141416;border:1px solid #1f1f23;color:#f8fafc;outline:none;",
    label: "color:#9ca3af;font-size:13px;margin-bottom:6px;",
    row: "display:grid;grid-template-columns:1fr 1fr;gap:12px;",
    section: "background:#111216;border:1px solid #1f1f23;border-radius:12px;padding:16px;margin-bottom:16px;",
    btn: "padding:10px 14px;border-radius:10px;border:1px solid #1f1f23;background:#7c3aed;color:white;font-weight:700;cursor:pointer;",
  };

  return (
    <div style={{ padding: 24, color: "#f8fafc", background: "#0b0b0c", minHeight: "100vh" }}>
      <div style={{ marginBottom: 16 }}>
        <Link to="/" style={{ color: "#9ca3af", textDecoration: "none" }}>← Back</Link>
      </div>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Add Event</h1>
      <div style={{ color: "#9ca3af", marginBottom: 16 }}>
        Set <strong>Display Start</strong> and <strong>Display End</strong> to auto show/hide the event.
      </div>

      <form onSubmit={submit}>
        <div style={{ ...toStyle(input.section) }}>
          <div style={toStyle(input.row)}>
            <div>
              <div style={toStyle(input.label)}>Title</div>
              <input style={toStyle(input.base)} value={form.title} onChange={(e)=>upd("title", e.target.value)} required />
            </div>
            <div>
              <div style={toStyle(input.label)}>Province</div>
              <select style={toStyle(input.base)} value={form.provinceSlug} onChange={(e)=>upd("provinceSlug", e.target.value)}>
                {provinces.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={toStyle(input.label)}>Description</div>
            <textarea rows={4} style={toStyle(input.base)} value={form.description} onChange={(e)=>upd("description", e.target.value)} />
          </div>
        </div>

        <div style={toStyle(input.section)}>
          <div style={toStyle(input.row)}>
            <div>
              <div style={toStyle(input.label)}>City</div>
              <input style={toStyle(input.base)} value={form.city} onChange={(e)=>upd("city", e.target.value)} />
            </div>
            <div>
              <div style={toStyle(input.label)}>Venue</div>
              <input style={toStyle(input.base)} value={form.venue} onChange={(e)=>upd("venue", e.target.value)} />
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={toStyle(input.label)}>Banner Image URL</div>
            <input style={toStyle(input.base)} value={form.imageUrl} onChange={(e)=>upd("imageUrl", e.target.value)} placeholder="https://..." required />
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={toStyle(input.label)}>Ticket Link (optional)</div>
            <input style={toStyle(input.base)} value={form.ticketLink} onChange={(e)=>upd("ticketLink", e.target.value)} placeholder="https://..." />
          </div>
        </div>

        <div style={toStyle(input.section)}>
          <div style={toStyle(input.row)}>
            <div>
              <div style={toStyle(input.label)}>Latitude</div>
              <input style={toStyle(input.base)} value={form.lat} onChange={(e)=>upd("lat", e.target.value)} placeholder="-26.2041" />
            </div>
            <div>
              <div style={toStyle(input.label)}>Longitude</div>
              <input style={toStyle(input.base)} value={form.lng} onChange={(e)=>upd("lng", e.target.value)} placeholder="28.0473" />
            </div>
          </div>
        </div>

        <div style={toStyle(input.section)}>
          <div style={toStyle(input.row)}>
            <div>
              <div style={toStyle(input.label)}>Event Start</div>
              <input type="datetime-local" style={toStyle(input.base)}
                value={form.startTime}
                onChange={(e)=>upd("startTime", e.target.value)}
                required />
            </div>
            <div>
              <div style={toStyle(input.label)}>Event End</div>
              <input type="datetime-local" style={toStyle(input.base)}
                value={form.endTime}
                onChange={(e)=>upd("endTime", e.target.value)}
                required />
            </div>
          </div>

          <div style={{ marginTop: 12, ...toStyle(input.row) }}>
            <div>
              <div style={toStyle(input.label)}>Display Start (when to show)</div>
              <input type="datetime-local" style={toStyle(input.base)}
                value={form.displayStart}
                onChange={(e)=>upd("displayStart", e.target.value)}
                required />
            </div>
            <div>
              <div style={toStyle(input.label)}>Display End (auto-remove)</div>
              <input type="datetime-local" style={toStyle(input.base)}
                value={form.displayEnd}
                onChange={(e)=>upd("displayEnd", e.target.value)}
                required />
            </div>
          </div>

          <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
            <label>
              <input type="checkbox" checked={form.featured} onChange={(e)=>upd("featured", e.target.checked)} /> Featured
            </label>
            <label>
              <input type="checkbox" checked={form.published} onChange={(e)=>upd("published", e.target.checked)} /> Published
            </label>
          </div>
        </div>

        {err && <div style={{ color: "#f87171", marginBottom: 12 }}>{err}</div>}
        <button disabled={saving} style={toStyle(input.btn)}>{saving ? "Saving..." : "Save Event"}</button>
      </form>
    </div>
  );
}

function toStyle(str) {
  // quick helper to inline the CSS template above
  return Object.fromEntries(str.split(";").filter(Boolean).map(s=>{
    const [k,...v]=s.split(":"); return [k.trim(), v.join(":").trim()];
  }));
}
