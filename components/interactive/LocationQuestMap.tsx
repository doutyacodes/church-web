"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface LocationQuestMapProps {
  targetLat: number;
  targetLng: number;
  radiusMeters: number;
  locationName: string;
  userLat?: number | null;
  userLng?: number | null;
}

export function LocationQuestMap({
  targetLat,
  targetLng,
  radiusMeters,
  locationName,
  userLat,
  userLng,
}: LocationQuestMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [targetLat, targetLng],
      zoom: 15,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    L.circle([targetLat, targetLng], {
      radius: radiusMeters,
      color: "#7d1422",
      fillColor: "#7d1422",
      fillOpacity: 0.16,
      weight: 2,
    }).addTo(map);

    L.circleMarker([targetLat, targetLng], {
      radius: 9,
      color: "#ffffff",
      weight: 2.5,
      fillColor: "#7d1422",
      fillOpacity: 1,
    })
      .addTo(map)
      .bindPopup(locationName);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      userMarkerRef.current = null;
    };
  }, [targetLat, targetLng, radiusMeters, locationName]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || typeof userLat !== "number" || typeof userLng !== "number") {
      return;
    }

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userLat, userLng]);
    } else {
      userMarkerRef.current = L.circleMarker([userLat, userLng], {
        radius: 8,
        color: "#ffffff",
        weight: 2.5,
        fillColor: "#1d63c4",
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup("Your Location");
    }

    const bounds = L.latLngBounds(
      [targetLat, targetLng],
      [userLat, userLng]
    );
    map.fitBounds(bounds.pad(0.28), { maxZoom: 17 });
  }, [userLat, userLng, targetLat, targetLng]);

  return (
    <div
      ref={containerRef}
      aria-label={`Map showing ${locationName}`}
      className="h-[260px] w-full overflow-hidden rounded-xl border border-[#dfd8cc] bg-[#ede8df] sm:h-[300px]"
    />
  );
}
