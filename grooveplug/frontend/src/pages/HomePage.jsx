import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProvincePage() {
  const { provinceSlug } = useParams();

  // Convert slug to readable name
  const displayName = provinceSlug
    .split("-")
    .map((word) => word.toUpperCase())
    .join(" ");

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/" style={{ display: "inline-block", marginBottom: "1rem" }}>
        ← Back to Home
      </Link>
      <h1>{displayName}</h1>
      <p>Events for {displayName} will appear here soon...</p>
    </div>
  );
}
