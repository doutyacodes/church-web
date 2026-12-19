"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LOCATION_GROUPS } from "@/lib/homepage";

/** "Choose a Location" dropdown (matches the home page one) that opens the Locations page */
export function LocationPicker({ label = "Choose a Location" }: { label?: string }) {
  const router = useRouter();
  return (
    <div className="relative w-full max-w-[420px] mx-auto">
      <label htmlFor="loc-picker" className="sr-only">
        {label}
      </label>
      <select
        id="loc-picker"
        defaultValue=""
        onChange={(e) => {
          const val = e.target.value;
          if (!val) return;
          if (val === "online") {
            router.push("/#online");
            return;
          }
          router.push(`/locations/${val}`);
        }}
        className="lc-location-select"
      >
        <option value="">{label}</option>
        <option value="online">Life.Church Online</option>
        {LOCATION_GROUPS.map((g) => (
          <optgroup key={g.state} label={g.state}>
            {g.campuses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <span
        aria-hidden="true"
        className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#404041]"
      >
        ▾
      </span>
    </div>
  );
}
