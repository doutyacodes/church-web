"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CampusDetailInfo } from "@/lib/locations";
import { SocialCircleIcon } from "@/components/Icons";

export function CampusDetailView({ info }: { info: CampusDetailInfo }) {
  const [timesTab, setTimesTab] = useState<"weekly" | "christmas">("weekly");
  const { campus, state, abbr, pastor, phone } = info;
  const stateParam = encodeURIComponent(state.toLowerCase());

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Full-Bleed Campus Hero Photo */}
        <section
          aria-label={`Life.Church ${campus.name}`}
          className="relative w-full h-[260px] sm:h-[360px] bg-[#191a18] overflow-hidden"
        >
          <Image
            src="/images/pages/campus-exterior.jpg"
            alt={`Life.Church ${campus.name} campus exterior`}
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
          />
        </section>

        {/* Overlapping Left Sidebar + Right Stacked Feature Cards */}
        <section className="w-full bg-white pb-12 sm:pb-16">
          <div className="lc-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Sticky Campus Card */}
              <aside className="lg:col-span-5 -mt-16 sm:-mt-24 relative z-10 bg-white rounded-[10px] shadow-[0_8px_28px_rgba(0,0,0,0.14)] border border-[#ececec] p-6 sm:p-7">
                <Link
                  href={`/locations?open=${stateParam}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#009ecc] hover:underline mb-4"
                >
                  <span aria-hidden="true">‹</span>
                  <span>View all {state} locations</span>
                </Link>

                <h1 className="text-[28px] sm:text-[34px] font-black text-[#191a18] leading-tight mb-4">
                  {campus.name}
                </h1>

                {/* Campus Pastor */}
                <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-[#ececec]">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#ececec]">
                    <Image
                      src="/images/pages/pastor-portrait.jpg"
                      alt={`${pastor}, Campus Pastor`}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-[#191a18] leading-snug">
                      {pastor}
                    </p>
                    <p className="text-[13px] text-[#777779]">Campus Pastor</p>
                  </div>
                </div>

                {/* Service Times + 2-Tab Toggle */}
                <div className="mb-6">
                  <h2 className="text-[17px] font-bold text-[#191a18] mb-3">
                    Service Times
                  </h2>

                  <div
                    role="tablist"
                    aria-label="Service times schedule"
                    className="grid grid-cols-2 rounded-full bg-[#ececec] p-1 mb-4"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={timesTab === "christmas"}
                      onClick={() => setTimesTab("christmas")}
                      className={`py-1.5 px-3 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                        timesTab === "christmas"
                          ? "bg-white text-[#191a18] shadow-sm"
                          : "text-[#666667] hover:text-[#191a18]"
                      }`}
                    >
                      Christmas Times
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={timesTab === "weekly"}
                      onClick={() => setTimesTab("weekly")}
                      className={`py-1.5 px-3 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                        timesTab === "weekly"
                          ? "bg-white text-[#191a18] shadow-sm"
                          : "text-[#666667] hover:text-[#191a18]"
                      }`}
                    >
                      Weekly Times
                    </button>
                  </div>

                  {timesTab === "weekly" ? (
                    <div className="space-y-4 text-[14px] text-[#404041]">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#777779] mb-1">
                          SERVICE &amp; LIFEKIDS
                        </p>
                        <p>
                          <strong>Saturday:</strong> 5:00 PM, 6:30 PM
                        </p>
                        <p className="mt-1">
                          <strong>Sunday:</strong> 8:30 AM, 10:00 AM, 11:30 AM,
                          1:00 PM, 5:00 PM*, 6:30 PM
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#777779] mb-1">
                          SWITCH YOUTH
                        </p>
                        <p>
                          <strong>Wednesday:</strong> 7:00 PM
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 text-[14px] text-[#404041]">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#777779] mb-1">
                        CHRISTMAS AT LIFE.CHURCH
                      </p>
                      <p>
                        <strong>Tue, Dec 22:</strong> 7:00 PM
                      </p>
                      <p>
                        <strong>Wed, Dec 23:</strong> 5:30 PM, 7:00 PM
                      </p>
                      <p>
                        <strong>Thu, Dec 24:</strong> 1:00 PM, 2:30 PM, 4:00 PM,
                        5:30 PM
                      </p>
                    </div>
                  )}

                  <p className="text-[13px] text-[#666667] mt-4 leading-relaxed">
                    Weekend services last one hour. Switch experiences last two
                    hours.{" "}
                    <Link
                      href="/who-we-are/what-to-expect"
                      className="text-[#009ecc] font-semibold hover:underline"
                    >
                      Learn more
                    </Link>
                  </p>
                  <p className="text-[12px] text-[#777779] mt-2">
                    *Spanish subtitles are available at our 5:00pm Sunday
                    service.
                  </p>
                </div>

                {/* Invite a Friend */}
                <Link
                  href="/invite"
                  className="w-full inline-flex items-center justify-center rounded-full border border-[#191a18] text-[#191a18] text-[15px] font-semibold py-2.5 px-6 hover:bg-[#f6f6f6] transition-colors mb-6"
                >
                  Invite a Friend
                </Link>

                {/* Location / Phone / Contact */}
                <div className="space-y-4 text-[14px] border-t border-[#ececec] pt-5">
                  <div>
                    <p className="font-bold text-[#191a18] mb-0.5">Location</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#009ecc] hover:underline"
                    >
                      {campus.address}
                    </a>
                  </div>

                  <div>
                    <p className="font-bold text-[#191a18] mb-0.5">
                      Phone Number
                    </p>
                    <p className="text-[#404041]">{phone}</p>
                  </div>

                  <div>
                    <p className="font-bold text-[#191a18] mb-2">Contact Us</p>
                    <div className="flex items-center gap-3">
                      <a
                        href="https://www.facebook.com/life.church"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                      >
                        <SocialCircleIcon platform="facebook" />
                      </a>
                      <a
                        href="https://instagram.com/life.church"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <SocialCircleIcon platform="instagram" />
                      </a>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-3.5 h-8 rounded-full border border-[#dad8d6] text-[13px] font-semibold text-[#191a18] hover:border-[#009ecc]"
                      >
                        Questions?
                      </Link>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/prayer"
                      className="text-[14px] font-bold text-[#009ecc] hover:underline"
                    >
                      Ask for Prayer
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Column: 3 Stacked Horizontal Feature Cards */}
              <div className="lg:col-span-7 pt-4 lg:pt-10 space-y-6">
                <div className="lc-action-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 border border-[#f0f0f0]">
                  <div className="relative w-full sm:w-[180px] aspect-square rounded-[8px] overflow-hidden shrink-0">
                    <Image
                      src="/images/media/series-light.jpg"
                      alt="Come to Worship current sermon series"
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[#7e0e18]/65 flex items-center justify-center p-3 text-center">
                      <span className="text-white font-black uppercase text-lg leading-tight">
                        Come to Worship
                      </span>
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-[22px] font-bold text-[#191a18] mb-2">
                      Current Series
                    </h2>
                    <p className="text-[16px] text-[#404041] leading-relaxed mb-4">
                      Catch up on recent messages from Life.Church {campus.name}{" "}
                      and explore our current sermon series.
                    </p>
                    <Link
                      href="/media/messages/come-to-worship"
                      className="lc-btn-primary-light inline-flex items-center justify-center px-6 py-2 text-[14px]"
                    >
                      Watch Now
                    </Link>
                  </div>
                </div>

                <div className="lc-action-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 border border-[#f0f0f0]">
                  <div className="relative w-full sm:w-[180px] aspect-square rounded-[8px] overflow-hidden shrink-0">
                    <Image
                      src="/images/pages/small-group-circle.jpg"
                      alt="Friends meeting in a LifeGroup"
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-[22px] font-bold text-[#191a18] mb-2">
                      Find a LifeGroup
                    </h2>
                    <p className="text-[16px] text-[#404041] leading-relaxed mb-4">
                      You weren’t meant to do life alone. Connect with people in{" "}
                      {campus.name}, {abbr} to laugh, pray, and grow together.
                    </p>
                    <Link
                      href="/lifegroups/search"
                      className="lc-btn-primary-light inline-flex items-center justify-center px-6 py-2 text-[14px]"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>

                <div className="lc-action-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 border border-[#f0f0f0]">
                  <div className="relative w-full sm:w-[180px] aspect-square rounded-[8px] overflow-hidden shrink-0">
                    <Image
                      src="/images/media/kids-laughing.jpg"
                      alt="Children smiling in LifeKids"
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-[22px] font-bold text-[#191a18] mb-2">
                      New to LifeKids?
                    </h2>
                    <p className="text-[16px] text-[#404041] leading-relaxed mb-4">
                      LifeKids offers safe, fun, age-specific environments for
                      kids birth through 6th grade during every weekend service.
                    </p>
                    <Link
                      href="/kids/what-to-expect"
                      className="lc-btn-primary-light inline-flex items-center justify-center px-6 py-2 text-[14px]"
                    >
                      Learn What to Expect
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What to Expect Centered Band */}
        <section className="w-full bg-white py-12 border-t border-[#f0f0f0]">
          <div className="max-w-[700px] mx-auto px-4 text-center">
            <h2 className="text-[26px] sm:text-[34px] font-black text-[#191a18] leading-tight mb-3">
              No matter who you are or where you’ve been, you’re welcome here.
            </h2>
            <p className="text-[18px] text-[#404041] mb-5">
              Casual atmosphere, authentic worship, and practical biblical
              teaching every weekend.
            </p>
            <Link
              href="/who-we-are/what-to-expect"
              className="text-[16px] font-bold text-[#009ecc] hover:underline"
            >
              Learn About Life.Church ›
            </Link>
          </div>
        </section>

        {/* Campus Events */}
        <section className="w-full bg-white py-12">
          <div className="lc-container max-w-[1000px]">
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#191a18] text-center mb-8">
              {campus.name} Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[10px] overflow-hidden border border-[#ececec] bg-white shadow-sm">
                <div className="relative aspect-[16/9]">
                  <Image
                    src="/images/pages/baptism-community.jpg"
                    alt="Baptism celebration at Life.Church"
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[22px] font-bold text-[#191a18] mb-2">
                    Baptism
                  </h3>
                  <p className="text-[16px] text-[#404041] mb-4">
                    Ready to go public with your faith in Jesus? Sign up to be
                    baptized at {campus.name}.
                  </p>
                  <Link
                    href="/yes"
                    className="lc-btn-primary-light inline-flex items-center justify-center px-6 py-2 text-[14px]"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>

              <div className="rounded-[10px] overflow-hidden border border-[#ececec] bg-white shadow-sm">
                <div className="relative aspect-[16/9]">
                  <Image
                    src="/images/pages/invite-friends.jpg"
                    alt="Community gathering at KNOWN"
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[22px] font-bold text-[#191a18] mb-2">
                    KNOWN
                  </h3>
                  <p className="text-[16px] text-[#404041] mb-4">
                    Get to know others, discover your gifts, and connect with
                    our {campus.name} church family.
                  </p>
                  <Link
                    href="/lifegroups"
                    className="lc-btn-primary-light inline-flex items-center justify-center px-6 py-2 text-[14px]"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Serve at Campus Royal Blue Band */}
        <section className="w-full bg-[#1366c5] text-white py-14 sm:py-16">
          <div className="lc-container max-w-[1000px]">
            <div className="text-center max-w-[660px] mx-auto mb-10">
              <h2 className="text-[28px] sm:text-[38px] font-black leading-tight mb-3">
                Serve at Life.Church {campus.name}
              </h2>
              <p className="text-[17px] sm:text-[18px] text-white/90">
                God can use your gifts and passions to make an eternal
                difference in our community.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Operations Team",
                  desc: "Prepare spaces, set up audio/visual tools, and help weekend services run smoothly.",
                  img: "/images/pages/serve-volunteers.jpg",
                },
                {
                  title: "Host Team",
                  desc: "Create a warm, welcoming environment from the parking lot to the auditorium.",
                  img: "/images/pages/host-team.jpg",
                },
                {
                  title: "LifeKids",
                  desc: "Invest in the next generation by helping kids learn about Jesus in fun ways.",
                  img: "/images/media/kids-crafts.jpg",
                },
                {
                  title: "Switch",
                  desc: "Mentor and encourage 6th–12th grade students every Wednesday night.",
                  img: "/images/media/youth-skate.jpg",
                },
              ].map((team) => (
                <div
                  key={team.title}
                  className="bg-white text-[#191a18] rounded-[10px] overflow-hidden shadow-lg flex flex-col"
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={team.img}
                      alt={team.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[20px] font-bold mb-2">
                        {team.title}
                      </h3>
                      <p className="text-[15px] text-[#404041] mb-4">
                        {team.desc}
                      </p>
                    </div>
                    <Link
                      href="/serving"
                      className="text-[15px] font-bold text-[#009ecc] hover:underline"
                    >
                      Sign Up to Serve →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Love Your Neighbor Band */}
        <section className="w-full bg-[#f5f5f5] py-14">
          <div className="max-w-[780px] mx-auto px-4 text-center">
            <h2 className="text-[28px] sm:text-[34px] font-black text-[#191a18] mb-3">
              Love Your Neighbor
            </h2>
            <p className="text-[17px] text-[#404041] leading-relaxed mb-7">
              We partner with local organizations around {campus.name} to care
              for families, schools, and neighbors in tangible ways.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <Link
                href="/missions/local"
                className="lc-btn-primary-light px-6 py-2.5 text-[14px] w-full sm:w-auto"
              >
                Search {campus.name} Local Partners
              </Link>
              <Link
                href="/lifegroups/search"
                className="lc-btn-primary-light px-6 py-2.5 text-[14px] w-full sm:w-auto"
              >
                Search Neighbor Groups
              </Link>
              <Link
                href="/missions"
                className="px-6 py-2.5 rounded-full border border-[#191a18] text-[#191a18] text-[14px] font-semibold hover:bg-white transition-colors w-full sm:w-auto"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
