"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const CITIES_OF_INTEREST = [
  { city: "Bentonville, Arkansas", img: "/images/pages/city-explore.jpg" },
  { city: "Falcon, Colorado", img: "/images/pages/campus-exterior.jpg" },
  { city: "Lincoln, Nebraska", img: "/images/pages/baptism-community.jpg" },
  { city: "Albuquerque, New Mexico", img: "/images/pages/invite-friends.jpg" },
  { city: "Columbus, Ohio", img: "/images/pages/serve-volunteers.jpg" },
  { city: "Nashville, Tennessee", img: "/images/media/worship-stage.jpg" },
  { city: "Burleson, Texas", img: "/images/pages/small-group-circle.jpg" },
  { city: "Houston, Texas", img: "/images/media/community-sunset.jpg" },
  { city: "Midlothian, Texas", img: "/images/pages/host-team.jpg" },
  { city: "Prosper, Texas", img: "/images/media/community-family.jpg" },
  { city: "Zona Rosa, Missouri", img: "/images/pages/city-explore.jpg" },
];

export function CitiesView() {
  const [modalCity, setModalCity] = useState<string | null>(null);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    city: "",
  });
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent, targetLabel: string) => {
    e.preventDefault();
    setSubmittedNote(
      `Thank you, ${formState.name || "friend"}! Your interest in ${targetLabel} has been recorded for UI preview.`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="relative w-full py-20 sm:py-28 bg-[#191a18] text-white overflow-hidden">
          <Image
            src="/images/pages/city-explore.jpg"
            alt="People gathering in community"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/45"
          />
          <div className="relative z-10 max-w-[700px] mx-auto px-4 text-center">
            <h1 className="text-[40px] sm:text-[60px] font-black leading-none mb-4">
              Where should we explore?
            </h1>
            <p className="text-[18px] sm:text-[20px] text-white/90 leading-relaxed mb-7">
              God is opening doors for new Life.Church locations across the
              country. See where we’re exploring next—or suggest your city.
            </p>
            <a
              href="#cities"
              className="lc-btn-primary-dark inline-flex items-center justify-center px-8 py-3 text-[16px]"
            >
              View Cities of Interest
            </a>
          </div>
        </section>

        {/* Cities of Interest 3-Column Grid */}
        <section id="cities" className="w-full bg-white py-14 sm:py-20">
          <div className="lc-container">
            <div className="max-w-[680px] mx-auto text-center mb-12">
              <h2 className="text-[30px] sm:text-[40px] font-black text-[#191a18] mb-3">
                Cities of Interest
              </h2>
              <p className="text-[18px] text-[#404041]">
                We’re praying about and exploring launching Life.Church
                locations in these cities. Let us know if you live nearby!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CITIES_OF_INTEREST.map((item) => (
                <div
                  key={item.city}
                  className="rounded-[10px] overflow-hidden border border-[#ececec] bg-white shadow-[0_3px_12px_rgba(0,0,0,0.08)]"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={item.img}
                      alt={item.city}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    />
                    <p className="absolute left-4 bottom-3 text-[20px] font-bold text-white">
                      {item.city}
                    </p>
                  </div>
                  <div className="px-4 py-3 bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedNote(null);
                        setModalCity(item.city);
                      }}
                      className="text-[15px] font-bold text-[#009ecc] hover:underline cursor-pointer"
                    >
                      I’m Interested
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Cities of Interest */}
        <section className="w-full bg-[#f6f6f6] py-16">
          <div className="max-w-[660px] mx-auto px-4 text-center">
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#191a18] mb-3">
              Future Cities of Interest
            </h2>
            <p className="text-[18px] text-[#404041] mb-7">
              Take a moment to share a city you think we should consider in the
              future.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedNote(null);
                setSuggestOpen(true);
              }}
              className="lc-btn-primary-light px-8 py-3 text-[16px] cursor-pointer"
            >
              Suggest Your City
            </button>
          </div>
        </section>
      </main>

      {/* City Interest / Suggest Modal */}
      {(modalCity || suggestOpen) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalCity ? `Interest in ${modalCity}` : "Suggest Your City"}
          className="fixed inset-0 z-[10000] bg-black/65 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-[460px] w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-[22px] font-bold text-[#191a18]">
                {modalCity ?? "Suggest Your City"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setModalCity(null);
                  setSuggestOpen(false);
                }}
                aria-label="Close modal"
                className="text-xl text-[#777779] hover:text-black cursor-pointer"
              >
                ×
              </button>
            </div>

            {submittedNote ? (
              <div className="space-y-4">
                <p className="text-[16px] text-[#191a18] bg-[#e7faff] p-4 rounded-lg">
                  {submittedNote}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setModalCity(null);
                    setSuggestOpen(false);
                  }}
                  className="lc-btn-primary-light w-full py-2.5 text-[15px] cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) =>
                  handleSubmit(
                    e,
                    modalCity ?? (formState.city || "your suggested city")
                  )
                }
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="city-name-input"
                    className="block text-sm font-semibold text-[#191a18] mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="city-name-input"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-lg border border-[#dad8d6] text-[#191a18]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city-email-input"
                    className="block text-sm font-semibold text-[#191a18] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="city-email-input"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-lg border border-[#dad8d6] text-[#191a18]"
                  />
                </div>
                {suggestOpen && (
                  <div>
                    <label
                      htmlFor="city-suggest-input"
                      className="block text-sm font-semibold text-[#191a18] mb-1"
                    >
                      City &amp; State
                    </label>
                    <input
                      id="city-suggest-input"
                      type="text"
                      required
                      placeholder="e.g., Austin, Texas"
                      value={formState.city}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, city: e.target.value }))
                      }
                      className="w-full h-11 px-3 rounded-lg border border-[#dad8d6] text-[#191a18]"
                    />
                  </div>
                )}
                <button
                  type="submit"
                  className="lc-btn-primary-light w-full py-2.5 text-[15px] cursor-pointer"
                >
                  Submit Interest
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
