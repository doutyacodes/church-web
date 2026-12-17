"use client";

import React, { useState } from "react";
import { Cover } from "../section/Blocks";

const ALBUMS = [
  { title: "Good News", meta: "2026", from: "#134e4a", to: "#14b8a6" },
  { title: "Hunger", meta: "2026", from: "#4c1d95", to: "#ec4899" },
  { title: "El Camino", meta: "2026", from: "#713f12", to: "#f59e0b" },
  { title: "Digno de Alabar", meta: "2026", from: "#7f1d1d", to: "#ef4444" },
  { title: "Tanto", meta: "2025", from: "#1e3a8a", to: "#38bdf8" },
  { title: "Upside Down", meta: "2025 · 1 Song", from: "#0f172a", to: "#6366f1" },
  { title: "The Way", meta: "2025 · 10 Songs", from: "#0f2027", to: "#2c5364" },
  { title: "Creed", meta: "2025 · 1 Song", from: "#292524", to: "#a16207" },
  { title: "Everlasting", meta: "2024", from: "#064e3b", to: "#84cc16" },
  { title: "Glory in the Room", meta: "2024 · Live EP", from: "#312e81", to: "#a855f7" },
  { title: "Acoustic Sessions", meta: "2023", from: "#78350f", to: "#d97706" },
  { title: "All for You", meta: "2023", from: "#831843", to: "#fb7185" },
];

export function AlbumsGrid() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? ALBUMS : ALBUMS.slice(0, 8);

  return (
    <>
      <ul className="list-none m-0 p-0 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        {visible.map((a) => (
          <li key={a.title}>
            <a
              href="https://open.spotify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="transition-transform duration-200 group-hover:-translate-y-1">
                <Cover title={a.title} from={a.from} to={a.to} />
              </div>
              <p className="mt-3 text-[16px] font-bold text-[#191a18] leading-tight">
                {a.title}
              </p>
              <p className="text-[14px] text-[#777779]">{a.meta}</p>
            </a>
          </li>
        ))}
      </ul>
      {!showAll && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="lc-btn-primary-light inline-flex items-center justify-center text-[16px] min-h-[44px] px-8 py-[10px] cursor-pointer"
          >
            Show More
          </button>
        </div>
      )}
    </>
  );
}
