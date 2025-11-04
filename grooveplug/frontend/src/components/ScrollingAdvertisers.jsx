import React, { useEffect, useRef } from "react";
import "./ScrollingAdvertisers.css";

/**
 * advertisers: Array<{ id, title, href, thumb? }>
 * - thumb can be an imported image from src/assets (optional)
 */
export default function ScrollingAdvertisers({ advertisers = [] }) {
  const trackRef = useRef(null);

  // Duplicate list to create a seamless loop
  const items = [...advertisers, ...advertisers];

  useEffect(() => {
    // Nothing special here; pure CSS handles the scroll.
    // This hook exists if you want to do future dynamic speeds, etc.
  }, []);

  return (
    <div className="ticker">
      <div className="ticker__mask">
        <ul className="ticker__track" ref={trackRef}>
          {items.map((ad, idx) => (
            <li key={`${ad.id}-${idx}`} className="ticker__item">
              <a href={ad.href} className="ticker__link">
                {ad.thumb ? (
                  <img src={ad.thumb} alt="" className="ticker__avatar" />
                ) : (
                  <div className="ticker__avatar ticker__avatar--placeholder" />
                )}
                <span className="ticker__text">{ad.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
