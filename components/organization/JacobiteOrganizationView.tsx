"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TimelineShowcase } from "@/components/organization/TimelineShowcase";
import {
  CANONICAL_FOUNDATIONS,
  CATHOLICI_HISTORY,
  DIOCESAN_SIGNIFICANCE_POINTS,
  ECCLESIOLOGICAL_DISCLOSURES,
  HIERARCHY_CHAIN,
  KEY_INSTITUTIONS,
  MOTHER_CHURCH_SECTIONS,
  ORG_LEAD_INTRO,
  PARUMALA_HIGHLIGHTS,
  PRESENT_DIOCESAN_GROUPS,
  SEVEN_ORIGINAL_DIOCESES,
} from "@/lib/jacobite-organization";

type GovernanceTabId =
  | "present"
  | "seven"
  | "canonical"
  | "hierarchy"
  | "catholici";

type DiocesanSubTabId = "kerala" | "special" | "india" | "global" | "all";

const GOVERNANCE_TABS: { id: GovernanceTabId; label: string }[] = [
  { id: "present", label: "Present Dioceses (23)" },
  { id: "seven", label: "1876 Seven Dioceses" },
  { id: "canonical", label: "Canonical Foundations" },
  { id: "hierarchy", label: "Hierarchy & Parish" },
  { id: "catholici", label: "Line of Catholici" },
];

function LeadingChevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="jsc-chevron w-4 h-4 text-[#7d1422] shrink-0"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function JacobiteOrganizationView() {
  const [activeGovTab, setActiveGovTab] = useState<GovernanceTabId>("present");
  const [activeDiocesanTab, setActiveDiocesanTab] =
    useState<DiocesanSubTabId>("kerala");

  const visibleDiocesanGroups =
    activeDiocesanTab === "all"
      ? PRESENT_DIOCESAN_GROUPS
      : PRESENT_DIOCESAN_GROUPS.filter((g) => g.id === activeDiocesanTab);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181716]">
      <Header />

      <main className="flex-1">
        {/* 1. Compact Architectural Hero */}
        <section className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[460px] flex items-end bg-[#141312] text-white overflow-clip">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jacobite/synod-malankara.jpg"
              alt="Holy Episcopal Synod of the Jacobite Syriac Orthodox Church gathered before the altar"
              className="block w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-[#121110]/65 to-[#121110]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121110]/85 via-[#121110]/35 to-transparent" />
          </div>

          <div className="relative z-10 jsc-container pt-20 pb-12 sm:pb-14 lg:pb-16">
            <div className="max-w-[740px] space-y-4">
              <h1 className="text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.025em] leading-[1.06] text-white text-balance">
                {ORG_LEAD_INTRO.title}
              </h1>
              <p className="text-[16.5px] sm:text-[19px] leading-[1.55] text-white/90 max-w-[600px] text-pretty">
                {ORG_LEAD_INTRO.subtitle} Authentic continuation of the apostolic faith planted in India by St. Thomas in 52 AD.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#heritage-timeline"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14px] font-bold transition-colors"
                >
                  Explore Timeline
                </a>
                <a
                  href="#governance-hub"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 border border-white/35 text-white text-[14px] font-semibold transition-colors"
                >
                  Dioceses &amp; Governance
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Open Mother Church & Apex Leadership Spread (Box-Free Editorial) */}
        <section className="bg-white py-14 sm:py-20">
          <div className="jsc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716] leading-tight tracking-[-0.015em] text-balance">
                United With the Holy See of Antioch
              </h2>
              <p className="text-[16px] leading-[1.72] text-[#4a4744] text-pretty">
                {ORG_LEAD_INTRO.summary}
              </p>
              <p className="text-[15.5px] leading-[1.72] text-[#55524d] text-pretty">
                The relationship between the Malankara Church and the Syriac Orthodox Church of Antioch is not one of colonial dependence, but profound ecclesiological unity rooted in shared apostolic faith, the West Syriac Liturgy of St. James, and Eucharistic communion.
              </p>

              <div className="jsc-accordion pt-2 border-t border-[#e5dfd5]">
                <details className="py-3 border-b border-[#e5dfd5]">
                  <summary className="text-[14.5px] font-bold text-[#7d1422] cursor-pointer">
                    <LeadingChevron />
                    <span>Read full Mother Church &amp; Malankara overview</span>
                  </summary>
                  <div className="pt-4 pl-7 space-y-4 text-[14.5px] leading-[1.72] text-[#4a4744]">
                    {MOTHER_CHURCH_SECTIONS.motherChurch.paragraphs.map((p) => (
                      <p key={p.slice(0, 28)}>{p}</p>
                    ))}
                    {MOTHER_CHURCH_SECTIONS.malankaraChurch.paragraphs.map((p) => (
                      <p key={p.slice(0, 28)}>{p}</p>
                    ))}
                  </div>
                </details>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {MOTHER_CHURCH_SECTIONS.apexLeadership.map((leader) => (
                <figure key={leader.name} className="space-y-4">
                  <div className="aspect-[4/5] rounded-2xl bg-[#f4f0e8] overflow-clip flex items-end justify-center pt-5 px-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="block w-full h-full object-contain object-bottom"
                    />
                  </div>
                  <figcaption className="space-y-1">
                    <h3 className="text-[18px] font-bold text-[#181716] leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-[13.5px] font-semibold text-[#7d1422]">
                      {leader.title}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-[#55524d]">
                      {leader.detail}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Four Distinct Interactive Timeline Concepts Showcase (old flat timeline set aside) */}
        <TimelineShowcase />

        {/* 4. Unified Interactive Governance & Diocesan Hub (One Clean Tabbed Space) */}
        <section
          id="governance-hub"
          className="scroll-mt-24 bg-[#f8f6f2] py-16 sm:py-20 border-b border-[#e5dfd5]"
        >
          <div className="jsc-container space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-[680px] space-y-2">
                <h2 className="text-[28px] sm:text-[38px] font-bold text-[#181716] leading-tight text-balance">
                  Governance, Canons &amp; Dioceses
                </h2>
                <p className="text-[15.5px] text-[#55524d]">
                  Switch between current dioceses, the 1876 seven-diocese foundation, canonical order, hierarchy, and the line of Catholici.
                </p>
              </div>
              <Link
                href="/churches"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[13.5px] font-semibold transition-colors shrink-0"
              >
                Open Churches Map
              </Link>
            </div>

            {/* Clean Underline Tab Bar */}
            <div
              role="tablist"
              aria-label="Governance and diocesan chapters"
              className="flex items-center gap-6 overflow-x-auto border-b border-[#dfd7ca]"
            >
              {GOVERNANCE_TABS.map((tab) => {
                const active = activeGovTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveGovTab(tab.id)}
                    className={`pb-3.5 text-[14.5px] font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                      active
                        ? "text-[#7d1422] border-[#7d1422]"
                        : "text-[#55524d] border-transparent hover:text-[#181716]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panel Content — Spacious Editorial Grids (Zero Spreadsheet Feel) */}
            <div role="tabpanel" className="pt-4">
              {activeGovTab === "present" && (
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-2.5">
                    {PRESENT_DIOCESAN_GROUPS.map((group) => {
                      const selected = activeDiocesanTab === group.id;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          onClick={() => setActiveDiocesanTab(group.id)}
                          className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                            selected
                              ? "bg-[#181716] text-white"
                              : "bg-white border border-[#e3dcd0] text-[#181716] hover:border-[#7d1422]"
                          }`}
                        >
                          {group.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setActiveDiocesanTab("all")}
                      className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        activeDiocesanTab === "all"
                          ? "bg-[#181716] text-white"
                          : "bg-white border border-[#e3dcd0] text-[#181716] hover:border-[#7d1422]"
                      }`}
                    >
                      All (23)
                    </button>
                  </div>

                  <div className="space-y-12">
                    {visibleDiocesanGroups.map((group) => (
                      <div key={group.id} className="space-y-5">
                        <div className="space-y-1.5 max-w-[780px]">
                          <h3 className="text-[22px] font-bold text-[#181716]">
                            {group.heading}
                          </h3>
                          {group.note && (
                            <p className="text-[14.5px] leading-relaxed text-[#55524d]">
                              {group.note}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {group.rows.map((row) => (
                            <article
                              key={row.diocese}
                              className="rounded-xl bg-white p-5 sm:p-6 border border-[#ebe4d8] hover:border-[#7d1422]/40 shadow-[0_1px_4px_rgba(24,23,22,0.04)] transition-colors space-y-2"
                            >
                              <h4 className="text-[16.5px] font-bold text-[#181716] leading-snug">
                                {row.diocese}
                              </h4>
                              <p className="text-[14px] text-[#55524d] leading-relaxed">
                                {row.bishop}
                              </p>
                            </article>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeGovTab === "seven" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-7 space-y-8">
                    <div className="space-y-1.5">
                      <h3 className="text-[22px] font-bold text-[#181716]">
                        The Seven Dioceses Established in 1876
                      </h3>
                      <p className="text-[14.5px] text-[#55524d]">
                        Consecrated at St. Thomas Church, North Paravur by His Holiness Patriarch Ignatius Peter IV, joined with Malankara Metropolitan Pulikkottil Joseph Mar Dionysius V.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SEVEN_ORIGINAL_DIOCESES.map((row) => (
                        <article
                          key={row.diocese}
                          className="rounded-xl bg-white p-5 border border-[#ebe4d8] shadow-[0_1px_4px_rgba(24,23,22,0.04)] space-y-1.5"
                        >
                          <h4 className="text-[16px] font-bold text-[#181716] leading-snug">
                            {row.diocese}
                          </h4>
                          <p className="text-[13.5px] text-[#55524d] leading-relaxed">
                            {row.bishop}
                          </p>
                        </article>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 pt-4">
                      {DIOCESAN_SIGNIFICANCE_POINTS.map((pt) => (
                        <div
                          key={pt.title}
                          className="pt-4 border-t border-[#dfd7ca] space-y-1.5"
                        >
                          <h4 className="text-[15.5px] font-bold text-[#181716]">
                            {pt.title}
                          </h4>
                          <p className="text-[14px] leading-relaxed text-[#55524d]">
                            {pt.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6 lg:pl-2">
                    <div className="flex items-center gap-5">
                      <div className="w-24 h-32 rounded-xl bg-white border border-[#e5dfd5] overflow-clip shrink-0 p-1.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/jacobite/saint-parumala.jpg"
                          alt="St. Gregorios of Parumala"
                          loading="lazy"
                          className="block w-full h-full object-contain rounded-lg"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-[20px] font-bold text-[#181716]">
                          St. Gregorios of Parumala
                        </h3>
                        <p className="text-[13.5px] font-semibold text-[#7d1422]">
                          The Model Bishop (1848–1902)
                        </p>
                        <p className="text-[13.5px] text-[#55524d]">
                          First canonized saint from Malankara (Fifth Diptych, 1987).
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-3 text-[14.5px] leading-relaxed text-[#4a4744] list-disc pl-5">
                      {PARUMALA_HIGHLIGHTS.map((point) => (
                        <li key={point.slice(0, 26)}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeGovTab === "canonical" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
                  {CANONICAL_FOUNDATIONS.map((item) => (
                    <article
                      key={item.id}
                      className="pt-6 border-t border-[#d8d0c3] space-y-3.5"
                    >
                      <h3 className="text-[20px] font-bold text-[#181716] leading-snug">
                        {item.heading}
                      </h3>
                      {item.paragraphs.map((p) => (
                        <p
                          key={p.slice(0, 28)}
                          className="text-[15px] leading-[1.72] text-[#4a4744]"
                        >
                          {p}
                        </p>
                      ))}
                    </article>
                  ))}
                </div>
              )}

              {activeGovTab === "hierarchy" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                  <div className="lg:col-span-7">
                    <ol className="relative border-l-2 border-[#d8d0c3] ml-3 space-y-8 pl-8">
                      {HIERARCHY_CHAIN.map((tier) => (
                        <li key={tier.title} className="relative space-y-1.5">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#7d1422] ring-4 ring-[#f8f6f2]"
                          />
                          <h3 className="text-[18.5px] font-bold text-[#181716]">
                            {tier.title}
                          </h3>
                          <p className="text-[14.5px] leading-relaxed text-[#4a4744]">
                            {tier.description}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="lg:col-span-5 space-y-7">
                    <div className="space-y-3">
                      <h3 className="text-[21px] font-bold text-[#181716]">
                        Democratic Parish Administration
                      </h3>
                      <p className="text-[15px] leading-[1.72] text-[#4a4744]">
                        While spiritual authority flows through the apostolic hierarchy from the Patriarch through the Catholicos and metropolitans to the parish priest, temporal administration of each parish rests with parishioners through elected parish committees under the Jacobite Syrian Christian Church Association (JSCA, adopted 2002).
                      </p>
                    </div>

                    <div className="jsc-accordion border-t border-[#d8d0c3]">
                      {ECCLESIOLOGICAL_DISCLOSURES.map((item, idx) => (
                        <details
                          key={item.id}
                          open={idx === 0}
                          className="py-4 border-b border-[#d8d0c3]"
                        >
                          <summary className="text-[15.5px] font-bold text-[#181716] cursor-pointer">
                            <LeadingChevron />
                            <span>{item.heading}</span>
                          </summary>
                          <div className="pt-3 pl-7 space-y-2.5 text-[14.5px] leading-relaxed text-[#4a4744]">
                            {item.paragraphs.map((p) => (
                              <p key={p.slice(0, 24)}>{p}</p>
                            ))}
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeGovTab === "catholici" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <h3 className="text-[22px] font-bold text-[#181716]">
                      The Maphrianate &amp; Catholicate in India
                    </h3>
                    <p className="text-[15px] leading-[1.72] text-[#4a4744]">
                      Originally established in 629 AD at Tigrit (Tagrit), Persia under St. Marutha (Marooso) and centered later at St. Matthew&apos;s Dayro in Mosul, Iraq, the Maphrianate of the East was abolished in 1860 at Deyrul&apos;al Zafran Monastery under Patriarch Ignatius Ya&apos;qub II.
                    </p>
                    <p className="text-[15px] leading-[1.72] text-[#4a4744]">
                      Re-established in India in 1964 at Kottayam by the Universal Synod presided over by Patriarch Mor Ignatius Ya&apos;qub III (designated Catholicos of India in 2002), the Catholicos oversees Malankara dioceses from Patriarch Ignatius Zakka I Iwas Centre, Puthencruz, near Kochi, Kerala.
                    </p>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CATHOLICI_HISTORY.map((row) => (
                      <article
                        key={row.name}
                        className="rounded-xl bg-white p-6 border border-[#ebe4d8] shadow-[0_1px_4px_rgba(24,23,22,0.04)] space-y-1.5"
                      >
                        <h4 className="text-[18px] font-bold text-[#181716]">
                          {row.name}
                        </h4>
                        <p className="text-[14px] font-medium text-[#7d1422]">
                          {row.period}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. Open Editorial Institutions Grid (Zero Clunky Boxed Borders) */}
        <section className="bg-white py-16 sm:py-20">
          <div className="jsc-container space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-[640px] space-y-2">
                <h2 className="text-[28px] sm:text-[36px] font-bold text-[#181716] leading-tight">
                  Seminary &amp; Church Organizations
                </h2>
                <p className="text-[15.5px] text-[#55524d]">
                  Clergy formation, Sunday School education, Youth ministry, and Women&apos;s fellowship supporting every diocese.
                </p>
              </div>
              <Link
                href="/media"
                className="text-[14px] font-bold text-[#7d1422] hover:underline shrink-0"
              >
                Explore Media &amp; Gallery
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_INSTITUTIONS.map((inst) => (
                <article
                  key={inst.id}
                  className="flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-4">
                    <div className="aspect-[16/10] rounded-xl overflow-clip bg-[#f4f0e8] flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={inst.image}
                        alt={inst.title}
                        loading="lazy"
                        className={`block w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          inst.id === "mjssa"
                            ? "object-contain p-5 bg-[#faf9f6]"
                            : "object-cover object-center"
                        }`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-[17px] font-bold text-[#181716] leading-snug">
                        {inst.title}
                      </h3>
                      <p className="text-[13px] text-[#7a746c]">
                        {inst.location}
                      </p>
                      <p className="text-[14px] leading-relaxed text-[#55524d]">
                        {inst.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={inst.href}
                    className="text-[13.5px] font-bold text-[#7d1422] hover:underline pt-1"
                  >
                    {inst.actionLabel}
                  </Link>
                </article>
              ))}
            </div>

            {/* Quiet Closing Blessing Line */}
            <div className="pt-12 mt-4 border-t border-[#e5dfd5] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <p className="text-[15.5px] italic text-[#4a4744] max-w-[740px] leading-relaxed">
                &ldquo;May the Holy Triune God, who called this Church into being through the Apostles St. Peter and St. Thomas, grant His abundant blessings upon all dioceses, bishops, clergy, and faithful. Amen.&rdquo;
              </p>
              <Link
                href="/churches"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#181716] hover:bg-[#33302d] text-white text-[14px] font-bold transition-colors shrink-0"
              >
                Browse All Churches
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
