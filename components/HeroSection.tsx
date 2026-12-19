"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LOCATION_GROUPS } from "@/lib/homepage";
import { LocationPinAlertSvg, SelectDoubleChevronSvg } from "./Icons";

export function HeroSection() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const router = useRouter();

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedLocation(val);
    if (!val) return;
    if (val === "Life.Church Online") {
      document.getElementById("online")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    for (const group of LOCATION_GROUPS) {
      const match = group.campuses.find((c) => c.name === val);
      if (match) {
        router.push(`/locations/${match.id}`);
        return;
      }
    }
    router.push("/locations");
  };

  return (
    <section
      id="hero-locations"
      aria-label="Welcome and campus finder"
      className="relative overflow-hidden w-full"
      style={{ backgroundColor: "#310910" }}
    >
      {/* Velvet texture background image (decorative) */}
      <Image
        src="/images/red-velvet-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        priority
        unoptimized
        className="object-cover object-center pointer-events-none select-none opacity-80"
      />
      {/* Deep burgundy gradient overlay matching life.church velvet depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(125deg, rgba(50, 8, 15, 0.62) 0%, rgba(90, 14, 26, 0.45) 55%, rgba(34, 5, 10, 0.68) 100%)",
        }}
      />

      <div className="relative z-10 lc-container py-8 sm:py-[51px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-9 items-center">
          {/* Right on desktop / Top on mobile (.reversed) */}
          <div className="order-1 sm:order-2 w-full">
            <div className="aspect-square w-full max-w-[584px] mx-auto rounded-[16px] overflow-hidden">
              <Image
                src="/images/hero-christmas.jpg"
                alt="Two smiling children in festive red sweaters sitting in front of a lit Christmas tree"
                width={584}
                height={584}
                sizes="(max-width: 640px) 100vw, 584px"
                priority
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Left on desktop / Bottom on mobile */}
          <div className="order-2 sm:order-1 text-white">
            <h1 className="text-[40px] sm:text-[64px] font-black leading-none tracking-normal mb-4 sm:mb-5">
              There’s a place for you here.
            </h1>

            <p className="text-[20px] font-normal leading-[1.43] text-white/95 mb-6">
              God created you on purpose for a purpose. At Life.Church, we want
              to help you become the person He created you to be. This
              Christmas season, learn more about God and the good plans He has
              for you.
            </p>

            {/* Smart location prompt */}
            <div className="flex items-start gap-2.5 text-[15px] leading-snug text-white mb-5">
              <LocationPinAlertSvg className="w-5 h-5 mt-0.5 shrink-0 text-white" />
              <div>
                <p className="font-semibold">
                  {selectedLocation
                    ? "Selected campus:"
                    : "No locations found nearby."}
                </p>
                {selectedLocation ? (
                  <p className="font-bold underline">{selectedLocation}</p>
                ) : (
                  <a
                    href="#online"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("online")
                        ?.scrollIntoView({ behavior: "auto" });
                    }}
                    className="font-bold underline hover:text-white/85 transition-colors"
                  >
                    Check out Life.Church Online!
                  </a>
                )}
              </div>
            </div>

            {/* Campus location dropdown */}
            <div className="relative w-full">
              <label htmlFor="location-select" className="sr-only">
                Choose a Location
              </label>
              <select
                id="location-select"
                name="location-select"
                value={selectedLocation}
                onChange={handleLocationChange}
                className="lc-location-select"
              >
                <option value="">Choose a Location</option>
                <option value="Life.Church Online">Life.Church Online</option>
                {LOCATION_GROUPS.map((group) => (
                  <optgroup key={group.state} label={group.state}>
                    {group.campuses.map((campus) => (
                      <option key={campus.id} value={campus.name}>
                        {campus.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <SelectDoubleChevronSvg className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
