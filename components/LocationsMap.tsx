"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";
import { CampusLocation, STATE_LOCATIONS } from "@/lib/locations";

interface LocationsMapProps {
  selectedStateName: string | null;
  selectedCampusId: string | null;
  onSelectCampus: (campusId: string) => void;
}

function createPinIcon(letter?: string, isSelected?: boolean) {
  const fill = isSelected ? "#520a14" : "#7d1422";
  const ringStroke = isSelected ? 'stroke="#e6c88a" stroke-width="1.5"' : 'stroke="#ffffff" stroke-width="1"';
  const labelSvg = letter
    ? `<text x="15" y="18.5" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">${letter}</text>`
    : `<circle cx="15" cy="14" r="4" fill="#ffffff" />`;

  return L.divIcon({
    className: "lc-pin-icon",
    html: `
      <svg width="30" height="40" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.35));">
        <path d="M15 0C6.716 0 0 6.716 0 15C0 25.5 15 40 15 40C15 40 30 25.5 30 15C30 6.716 23.284 0 15 0Z" fill="${fill}" ${ringStroke} />
        ${labelSvg}
      </svg>
    `,
    iconSize: [30, 40],
    iconAnchor: [15, 39],
    popupAnchor: [0, -34],
  });
}

export default function LocationsMap({
  selectedStateName,
  selectedCampusId,
  onSelectCampus,
}: LocationsMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const clusterGroupRef = useRef<L.MarkerClusterGroup | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const prevSelectedRef = useRef<string | null>(null);
  const router = useRouter();
  const routerRef = useRef(router);
  const onSelectCampusRef = useRef(onSelectCampus);

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    onSelectCampusRef.current = onSelectCampus;
  }, [onSelectCampus]);

  // Initialize Leaflet map + MarkerClusterGroup once on mount
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [37.8, -95.5],
      zoom: 4,
      minZoom: 3,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: "topright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const clusterGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
      maxClusterRadius: 55,
      iconCreateFunction: (cluster) => {
        const count = cluster.getChildCount();
        const size = count >= 15 ? 54 : count >= 5 ? 46 : 38;
        return L.divIcon({
          className: "lc-cluster-icon",
          html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:#7d1422;color:#ffffff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;box-shadow:0 3px 10px rgba(82,10,20,0.35);border:2px solid rgba(255,255,255,0.45);">${count}</div>`,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });
      },
    });

    map.addLayer(clusterGroup);

    map.on("popupopen", (e) => {
      const popupEl = e.popup.getElement();
      if (!popupEl) return;
      const btn = popupEl.querySelector<HTMLButtonElement>("[data-campus-slug]");
      if (btn) {
        btn.onclick = () => {
          const slug = btn.getAttribute("data-campus-slug");
          if (slug) routerRef.current.push(`/locations/${slug}`);
        };
      }
    });

    mapRef.current = map;
    clusterGroupRef.current = clusterGroup;

    const markersMap = markersByIdRef.current;

    return () => {
      map.remove();
      mapRef.current = null;
      clusterGroupRef.current = null;
      markersMap.clear();
    };
  }, []);

  // Populate / refresh markers whenever selectedStateName or selectedCampusId changes
  useEffect(() => {
    const map = mapRef.current;
    const clusterGroup = clusterGroupRef.current;
    if (!map || !clusterGroup) return;

    clusterGroup.clearLayers();
    markersByIdRef.current.clear();

    const activeStateObj = selectedStateName
      ? STATE_LOCATIONS.find((s) => s.state === selectedStateName) || null
      : null;

    const campusesToRender: { campus: CampusLocation; stateName: string }[] =
      activeStateObj
        ? activeStateObj.campuses.map((c) => ({
            campus: c,
            stateName: activeStateObj.state,
          }))
        : STATE_LOCATIONS.flatMap((s) =>
            s.campuses.map((c) => ({ campus: c, stateName: s.state }))
          );

    campusesToRender.forEach(({ campus }) => {
      const showLetter = Boolean(activeStateObj);
      const isSelected = campus.id === prevSelectedRef.current;
      const marker = L.marker([campus.lat, campus.lng], {
        icon: createPinIcon(showLetter ? campus.letter : undefined, isSelected),
        title: `${campus.name} Church`,
      });

      marker.bindPopup(
        `<div>
          <div style="font-weight:700;font-size:17px;color:#181716;line-height:1.25;">${campus.name}</div>
          <div style="font-size:12.5px;color:#55524d;margin-top:3px;">${campus.address}</div>
          <button type="button" data-campus-slug="${campus.id}" style="margin-top:8px;font-size:14px;font-weight:700;color:#7d1422;background:none;border:none;cursor:pointer;padding:2px 4px;">View Church Details</button>
        </div>`
      );

      marker.on("click", () => {
        onSelectCampusRef.current(campus.id);
      });

      markersByIdRef.current.set(campus.id, marker);
      clusterGroup.addLayer(marker);
    });
  }, [selectedStateName]);

  // Restyle only the previously/newly selected pins (no full rebuild => no flicker)
  useEffect(() => {
    const markers = markersByIdRef.current;
    const activeStateObj = selectedStateName
      ? STATE_LOCATIONS.find((s) => s.state === selectedStateName) || null
      : null;
    const restyle = (id: string | null, selected: boolean) => {
      if (!id) return;
      const marker = markers.get(id);
      const campus = activeStateObj?.campuses.find((c) => c.id === id);
      if (marker) {
        marker.setIcon(
          createPinIcon(activeStateObj ? campus?.letter : undefined, selected)
        );
      }
    };
    restyle(prevSelectedRef.current, false);
    restyle(selectedCampusId, true);
    prevSelectedRef.current = selectedCampusId;
  }, [selectedCampusId, selectedStateName]);

  // Fly/zoom smoothly when selected state changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!selectedStateName) {
      map.closePopup();
      map.flyTo([37.8, -95.5], 4, { duration: 0.65 });
      return;
    }

    const activeStateObj = STATE_LOCATIONS.find(
      (s) => s.state === selectedStateName
    );
    if (!activeStateObj || activeStateObj.campuses.length === 0) return;

    if (activeStateObj.campuses.length === 1) {
      const only = activeStateObj.campuses[0];
      map.flyTo([only.lat, only.lng], 9, { duration: 0.65 });
      return;
    }

    const bounds = L.latLngBounds(
      activeStateObj.campuses.map((c) => [c.lat, c.lng] as [number, number])
    );
    map.flyToBounds(bounds, {
      padding: [64, 64],
      maxZoom: 9,
      duration: 0.65,
    });
  }, [selectedStateName]);

  // Pan/uncluster and open popup when a campus is picked from the sidebar
  useEffect(() => {
    const map = mapRef.current;
    const clusterGroup = clusterGroupRef.current;
    if (!map || !clusterGroup || !selectedCampusId) return;

    const marker = markersByIdRef.current.get(selectedCampusId);
    if (!marker) return;

    clusterGroup.zoomToShowLayer(marker, () => {
      marker.openPopup();
    });
  }, [selectedCampusId]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive church campus map"
      className="lc-leaflet-map w-full h-full bg-[#e6ebe4]"
    />
  );
}
