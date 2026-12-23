"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  COMMUNITY_PILLARS,
  DAILY_COMPANION_ITEMS,
  DIOCESE_REGION_TABS,
  DISCOVER_LEAD_CARD,
  DISCOVER_SIDE_ITEMS,
  FAITH_ACTION_LINKS,
  getDailyAndUpcomingFeasts,
  getFeastCalendarData,
  HISTORICAL_MILESTONES,
  LEADERSHIP_HEADS,
} from "@/lib/jacobite-home";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function HomeSections() {
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);
  const [referenceDate, setReferenceDate] = useState<Date>(
    () => new Date(2026, 11, 23)
  );
  const [selectedMonth, setSelectedMonth] = useState<number>(11);

  const [activeMilestoneId, setActiveMilestoneId] = useState<string>("ad37");
  const [activeDioceseRegion, setActiveDioceseRegion] = useState<
    "kerala" | "india" | "global"
  >("kerala");
  const [activeCommunityId, setActiveCommunityId] = useState<string>("youth");

  useEffect(() => {
    const t = setTimeout(() => {
      const now = new Date();
      setReferenceDate(now);
      setSelectedMonth(now.getMonth());
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const { todayEntry, upcoming, monthName } = useMemo(
    () => getDailyAndUpcomingFeasts(referenceDate),
    [referenceDate]
  );

  const selectedMonthEvents = useMemo(() => {
    const all = getFeastCalendarData();
    const prefix = `2026-${String(selectedMonth + 1).padStart(2, "0")}-`;
    return Object.keys(all)
      .filter((k) => k.startsWith(prefix))
      .sort()
      .map((k) => ({
        dateKey: k,
        day: Number(k.split("-")[2]),
        feastName: all[k].feastName,
      }));
  }, [selectedMonth]);

  const activeMilestone =
    HISTORICAL_MILESTONES.find((m) => m.id === activeMilestoneId) ||
    HISTORICAL_MILESTONES[0];

  const activeRegionData =
    DIOCESE_REGION_TABS.find((r) => r.id === activeDioceseRegion) ||
    DIOCESE_REGION_TABS[0];

  const activePillar =
    COMMUNITY_PILLARS.find((p) => p.id === activeCommunityId) ||
    COMMUNITY_PILLARS[0];

  return (
    <>
      {/* 02. Faith, wherever life takes you */}
      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <h2 className="text-[28px] sm:text-[38px] font-bold text-[#181716] leading-[1.15] tracking-[-0.015em]">
              Faith, wherever life takes you.
            </h2>
            <p className="text-[16px] leading-[1.68] text-[#4a4744]">
              To understand the Jacobite Syriac Orthodox Church is to journey back to the very dawn of Christianity—to the Apostles and the unaltered worship they handed down through the West Syriac liturgy and prayers of the Church.
            </p>

            <ul className="space-y-3 pt-2">
              {FAITH_ACTION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-block text-[15.5px] font-semibold text-[#7d1422] hover:text-[#181716] hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-2.5">
            <div className="rounded-lg overflow-hidden border border-[#e5dfd5] bg-[#f8f6f2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jacobite/gallery-2.jpg"
                alt="Bishops celebrating the West Syriac liturgy with the Holy Gospel"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <p className="text-[13px] text-[#6a655e]">
              West Syriac Rite &amp; Holy Liturgy of St. James preserved across parishes worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* 03. Daily Faith Companion */}
      <section
        id="daily-faith"
        className="bg-[#f4f0e8] py-14 sm:py-20 border-y border-[#e3dcd0]"
      >
        <div className="jsc-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[600px]">
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716] leading-tight">
                Make time for what matters.
              </h2>
            </div>
            <p className="text-[15.5px] text-[#55524d] max-w-[440px]">
              Follow the rhythm of feasts, fasts, and daily scripture appointed by the Syriac Orthodox Church.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 bg-[#5b0d17] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-[13px] font-semibold text-[#ebd4a6]">
                  {todayEntry
                    ? `Today, ${todayEntry.formattedDate}`
                    : `Liturgical Calendar · ${monthName}`}
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-bold leading-snug text-white">
                  {todayEntry
                    ? todayEntry.feastName
                    : upcoming[0]
                      ? `${upcoming[0].formattedDate}: ${upcoming[0].feastName}`
                      : "Syriac Orthodox Liturgical Year"}
                </h3>

                {upcoming.length > 1 && (
                  <div className="pt-4 border-t border-white/15 space-y-2.5">
                    <p className="text-[13px] font-semibold text-white/75">
                      Next Commemorations
                    </p>
                    <ul className="space-y-2 text-[14px] text-white/90">
                      {upcoming.slice(1, 4).map((ev) => (
                        <li key={ev.dateKey} className="flex gap-2.5">
                          <span className="font-bold text-[#ebd4a6] shrink-0">
                            {ev.formattedDate.replace(/, \d{4}$/, "")}
                          </span>
                          <span>{ev.feastName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setCalendarModalOpen(true)}
                className="w-full py-3 px-5 rounded-md bg-white hover:bg-[#f4f0e8] text-[#181716] text-[14px] font-bold transition-colors cursor-pointer"
              >
                Open {monthName} Calendar
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DAILY_COMPANION_ITEMS.map((item) =>
                item.href === "#open-calendar" ? (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCalendarModalOpen(true)}
                    className="text-left p-6 rounded-xl bg-white border border-[#e3dcd0] hover:border-[#7d1422] transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div>
                      <h3 className="text-[17px] font-bold text-[#181716] group-hover:text-[#7d1422] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] text-[#55524d] mt-1.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="text-[13.5px] font-bold text-[#7d1422]">
                      Browse Schedule
                    </span>
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="p-6 rounded-xl bg-white border border-[#e3dcd0] hover:border-[#7d1422] transition-colors flex flex-col justify-between gap-4 group"
                  >
                    <div>
                      <h3 className="text-[17px] font-bold text-[#181716] group-hover:text-[#7d1422] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] text-[#55524d] mt-1.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="text-[13.5px] font-bold text-[#7d1422]">
                      Open Resource
                    </span>
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 04. Historical Lineage */}
      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[680px] space-y-2">
              <h2 className="text-[28px] sm:text-[38px] font-bold text-[#181716] leading-tight">
                Nearly 2,000 years of faith. Still living.
              </h2>
              <p className="text-[15.5px] text-[#55524d]">
                Select any pivotal era below to explore our journey from Antioch to Malankara.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-[14.5px] font-bold shrink-0">
              <Link href="/who-we-are" className="text-[#7d1422] hover:underline">
                Explore History
              </Link>
              <a
                href="https://www.oursaints.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181716] hover:text-[#7d1422]"
              >
                Meet Our Saints
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div
                role="tablist"
                aria-label="Church history eras"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {HISTORICAL_MILESTONES.map((era) => {
                  const selected = era.id === activeMilestone.id;
                  return (
                    <button
                      key={era.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveMilestoneId(era.id)}
                      className={`px-3 py-3 rounded-lg border text-center transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#181716] border-[#181716] text-white"
                          : "bg-[#f8f6f2] border-[#e5dfd5] text-[#181716] hover:border-[#7d1422]"
                      }`}
                    >
                      <span className="block text-[14px] font-bold">
                        {era.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 sm:p-8 rounded-xl bg-[#f8f6f2] border border-[#e5dfd5] space-y-3">
                <h3 className="text-[22px] sm:text-[26px] font-bold text-[#181716]">
                  {activeMilestone.title}
                </h3>
                <p className="text-[15.5px] leading-[1.68] text-[#4a4744]">
                  {activeMilestone.summary}
                </p>
                <div className="pt-2">
                  <Link
                    href="/who-we-are"
                    className="text-[14px] font-bold text-[#7d1422] hover:underline"
                  >
                    Read the full historical record
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-[#e5dfd5] bg-[#181716]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeMilestone.image}
                  alt={activeMilestone.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. One Church. Across the world. */}
      <section className="bg-[#f8f6f2] py-14 sm:py-20 border-y border-[#e5dfd5]">
        <div className="jsc-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[660px] space-y-2.5">
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716] leading-tight">
                Wherever you go, you belong.
              </h2>
              <p className="text-[15.5px] text-[#4a4744] leading-relaxed">
                Organized into metropolitan dioceses spanning Kerala, India, and the global diaspora under the Holy Episcopal Synod.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/locations"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[14px] font-bold transition-colors"
              >
                Find a Church
              </Link>
              <Link
                href="/who-we-are#dioceses"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#181716] text-[#181716] hover:bg-[#181716] hover:text-white text-[14px] font-bold transition-colors"
              >
                Explore All Dioceses
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#e5dfd5] overflow-hidden">
            <div className="px-5 py-3.5 bg-[#f4f0e8]/70 border-b border-[#e5dfd5] flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Diocese regions"
              >
                {DIOCESE_REGION_TABS.map((tab) => {
                  const active = tab.id === activeDioceseRegion;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveDioceseRegion(tab.id)}
                      className={`px-4 py-2 rounded-md text-[13.5px] font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#181716] text-white"
                          : "bg-white border border-[#ded7cc] text-[#3a3835] hover:border-[#7d1422]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-[13.5px] text-[#6a655e]">
                {activeRegionData.subtitle}
              </p>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeRegionData.items.map((item) => (
                <Link
                  key={item.diocese}
                  href="/locations"
                  className="p-4 rounded-lg border border-[#ece8e1] hover:border-[#7d1422] bg-[#faf9f6] transition-colors block"
                >
                  <p className="text-[15px] font-bold text-[#181716]">
                    {item.diocese}
                  </p>
                  <p className="text-[13.5px] text-[#55524d] mt-1">
                    {item.bishop}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06. Discover. Learn. Grow. */}
      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-[600px]">
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716]">
                Discover. Learn. Grow.
              </h2>
              <p className="text-[15.5px] text-[#55524d] mt-1.5">
                Explore gallery moments, lives of our saints, and teachings for all generations.
              </p>
            </div>
            <Link
              href="/media"
              className="text-[14.5px] font-bold text-[#7d1422] hover:underline shrink-0"
            >
              Explore All Media
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Link
              href={DISCOVER_LEAD_CARD.href}
              className="lg:col-span-7 group flex flex-col justify-between rounded-xl overflow-hidden border border-[#e5dfd5] bg-[#f8f6f2]"
            >
              <div className="overflow-hidden aspect-[16/10] bg-[#181716]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={DISCOVER_LEAD_CARD.image}
                  alt={DISCOVER_LEAD_CARD.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-2 bg-white border-t border-[#e5dfd5]">
                <h3 className="text-[22px] font-bold text-[#181716] group-hover:text-[#7d1422] transition-colors">
                  {DISCOVER_LEAD_CARD.title}
                </h3>
                <p className="text-[14.5px] text-[#55524d] leading-relaxed">
                  {DISCOVER_LEAD_CARD.description}
                </p>
              </div>
            </Link>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {DISCOVER_SIDE_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex-1 flex items-center gap-4 p-4 rounded-xl border border-[#e5dfd5] hover:border-[#7d1422] bg-[#faf9f6] transition-colors"
                >
                  <div className="w-24 sm:w-28 h-24 rounded-lg overflow-hidden border border-[#e5dfd5] shrink-0 bg-[#181716]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-[16px] font-bold text-[#181716] group-hover:text-[#7d1422] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#55524d] line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. A Community Beyond Sundays — Clean Human Editorial Showcase */}
      <section
        id="community"
        className="bg-[#161514] text-white py-16 sm:py-20 border-y border-white/10"
      >
        <div className="jsc-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-[660px] space-y-2">
              <h2 className="text-[30px] sm:text-[40px] font-bold text-white leading-tight">
                A community beyond Sundays.
              </h2>
              <p className="text-[16px] text-white/75">
                Where parishioners, young people, and families grow together throughout the week.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/matrimony/register"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14px] font-bold transition-colors"
              >
                Join Our Community
              </Link>
            </div>
          </div>

          {/* Clean Horizontal Tab Row — Zero Numbers, Zero Arrows */}
          <div
            role="tablist"
            aria-label="Community ministries"
            className="flex flex-wrap gap-2 border-b border-white/15 pb-4"
          >
            {COMMUNITY_PILLARS.map((pillar) => {
              const selected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCommunityId(pillar.id)}
                  className={`px-4 py-2.5 rounded-md text-[14px] font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#7d1422] text-white"
                      : "bg-white/[0.06] text-white/80 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  {pillar.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Calm Editorial Feature Card — Natural Prose & Clean Photo */}
          <div className="bg-[#201e1c] border border-white/10 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-5 bg-[#121110] min-h-[280px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePillar.image}
                alt={activePillar.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-[24px] sm:text-[30px] font-bold text-white leading-snug">
                  {activePillar.headline}
                </h3>
                <p className="text-[15.5px] text-white/85 leading-relaxed">
                  {activePillar.description}
                </p>
                <p className="text-[14.5px] text-white/70 leading-relaxed">
                  {activePillar.highlights.join(". ")}.
                </p>
                <p className="text-[14px] italic text-[#ebd4a6]">
                  {activePillar.quoteOrMotto}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={activePillar.ctaHref}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14px] font-bold transition-colors"
                >
                  {activePillar.ctaLabel}
                </Link>
                <span className="text-[12.5px] text-white/55">
                  Community membership is subject to verification.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 & 09 Combined Architectural Feature */}
      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden border border-[#e5dfd5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jacobite/gallery-5.jpg"
                alt="Parish members, elders, and community united in worship and outreach"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#e5dfd5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jacobite/patriarchate-3.jpg"
                alt="Church hierarchy and institutional leadership in council"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-2">
            <div className="space-y-4 md:border-r md:border-[#ece8e1] md:pr-8">
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#181716] leading-tight">
                Faith in action.
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#4a4744]">
                Through Vanitha Samajam (&ldquo;Faith in Action through Love and Service&rdquo;), parish charity programs, and Youth Association service wings, our communities support the sick, the elderly, and families across dioceses.
              </p>
              <div className="flex flex-wrap gap-6 text-[14.5px] font-bold pt-1">
                <Link href="/serving" className="text-[#7d1422] hover:underline">
                  Discover Our Initiatives
                </Link>
                <Link
                  href="/giving"
                  className="text-[#181716] hover:text-[#7d1422]"
                >
                  Support Our Mission
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#181716] leading-tight">
                Building a stronger tomorrow.
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#4a4744]">
                Anchored by the Malankara Syrian Orthodox Theological Seminary (MSOTS) at Udayagiri, Vettickal, along with MJSSA Sunday Schools and Church institutions, we equip future clergy and faithful generations.
              </p>
              <div className="flex flex-wrap gap-6 text-[14.5px] font-bold pt-1">
                <Link href="/churches" className="text-[#7d1422] hover:underline">
                  Explore Key Institutions
                </Link>
                <a
                  href="https://wa.me/918606815628"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#181716] hover:text-[#7d1422]"
                >
                  Connect With Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Our Church leadership */}
      <section
        id="leadership"
        className="bg-[#f8f6f2] py-14 sm:py-20 border-t border-[#e5dfd5]"
      >
        <div className="jsc-container space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-[680px] space-y-2.5">
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716]">
                Guided by faith. United in service.
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#55524d]">
                Spiritual leadership under the Universal Syriac Orthodox Church and the Holy Episcopal Synod in Malankara.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-[14px] font-bold shrink-0">
              <Link href="/who-we-are" className="text-[#7d1422] hover:underline">
                Holy Episcopal Synod
              </Link>
              <Link href="/locations" className="text-[#181716] hover:text-[#7d1422]">
                Our Dioceses
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {LEADERSHIP_HEADS.map((leader) => (
              <div
                key={leader.id}
                className="rounded-xl border border-[#e3dcd0] bg-white p-6 sm:p-7 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-[0_4px_16px_rgba(24,23,22,0.03)]"
              >
                <div className="w-32 h-40 rounded-lg bg-[#f4f0e8] border border-[#e5dfd5] overflow-hidden shrink-0 flex items-end justify-center pt-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="w-full h-full object-contain object-bottom"
                  />
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <p className="text-[12.5px] font-bold text-[#7d1422]">
                    {leader.role}
                  </p>
                  <h3 className="text-[20px] font-bold text-[#181716] leading-snug">
                    {leader.name}
                  </h3>
                  <p className="text-[14.5px] text-[#55524d] leading-relaxed">
                    {leader.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Closing sanctuary callout */}
      <section className="relative w-full bg-[#181716] text-white overflow-hidden">
        <div className="relative h-[380px] sm:h-[430px] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jacobite/gallery-8.jpg"
            alt="Sanctuary altar and congregation gathered in prayer"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#121110]/95 via-[#121110]/65 to-[#121110]/35"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="jsc-container text-center space-y-4">
              <h2 className="text-[30px] sm:text-[42px] font-bold text-white leading-tight">
                There is a place for you here.
              </h2>
              <p className="text-[16px] sm:text-[17.5px] text-white/88 max-w-[580px] mx-auto leading-relaxed">
                Whether you are discovering our faith, reconnecting with your Malankara roots, or looking for a parish home, we welcome you.
              </p>
              <div className="pt-2">
                <Link
                  href="/locations"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14.5px] font-bold transition-colors"
                >
                  Find Your Church
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Liturgical Calendar Modal */}
      {calendarModalOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="liturgical-calendar-title"
        >
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-hidden border border-[#e5dfd5] shadow-2xl flex flex-col">
            <div className="px-6 py-4 border-b border-[#ece8e1] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="liturgical-calendar-title"
                  className="text-[20px] font-bold text-[#181716]"
                >
                  Church Liturgical Calendar (2026)
                </h2>
                <p className="text-[13px] text-[#6a655e]">
                  Official feasts, fasts, and commemorations of the Syriac Orthodox Church
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCalendarModalOpen(false)}
                aria-label="Close calendar modal"
                className="px-3 py-1.5 rounded-md border border-[#e5dfd5] text-[13px] font-semibold text-[#181716] hover:bg-[#f8f6f2] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="px-6 py-3 bg-[#f8f6f2] border-b border-[#ece8e1] flex items-center justify-between gap-3">
              <label
                htmlFor="calendar-month-select"
                className="text-[13px] font-bold text-[#181716]"
              >
                Select Month
              </label>
              <select
                id="calendar-month-select"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="min-h-[40px] px-3 rounded-md border border-[#d6cfc4] bg-white text-[14px] font-semibold text-[#181716]"
              >
                {MONTHS.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m} 2026
                  </option>
                ))}
              </select>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              {selectedMonthEvents.length === 0 ? (
                <p className="text-[14px] text-[#6a655e]">
                  No fixed feast entries listed for {MONTHS[selectedMonth]} 2026.
                </p>
              ) : (
                <ul className="divide-y divide-[#ece8e1]">
                  {selectedMonthEvents.map((ev) => (
                    <li
                      key={ev.dateKey}
                      className="py-3 flex items-baseline gap-4 text-[14.5px]"
                    >
                      <span className="w-20 shrink-0 font-bold text-[#7d1422]">
                        {MONTHS[selectedMonth].slice(0, 3)} {ev.day}
                      </span>
                      <span className="text-[#181716] font-medium">
                        {ev.feastName}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
