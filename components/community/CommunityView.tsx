"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  COMMUNITY_ORGANIZATIONS,
  type CommunityOrganization,
} from "@/lib/jacobite-community";
import { PLANS, formatRupees } from "@/lib/matrimony/plans";
import {
  COMPATIBILITY_QUESTIONS,
  PERSONALITY_QUESTIONS,
} from "@/lib/matrimony/questions";

const MATRIMONY_STEPS = [
  {
    title: "Register",
    body: "Start for yourself, or as a parent for your son or daughter. Choose a 3, 6 or 12 month plan.",
  },
  {
    title: "Take two tests",
    body: `${PERSONALITY_QUESTIONS.length} questions on personality and ${COMPATIBILITY_QUESTIONS.length} on the life you want. Your matches come from your answers.`,
  },
  {
    title: "Connect",
    body: "Send a request to someone you would like to know. When they accept, you can chat.",
  },
];

const MATRIMONY_ROLES = [
  {
    title: "Parents can",
    items: [
      "View matches and profiles",
      "Search and use filters",
      "Shortlist the profiles they like",
      "Pay for or renew the membership",
    ],
  },
  {
    title: "Only your son or daughter can",
    items: [
      "Take the two tests",
      "Send and answer requests",
      "Read and write in chats",
      "Decide who to connect with",
    ],
  },
];

const MATRIMONY_FAQ = [
  {
    q: "Who can take the tests?",
    a: "Only the person who is getting married. A parent cannot take them for a son or daughter.",
  },
  {
    q: "What does Unverified mean?",
    a: "Our team checks each profile against an identity document and a church letter. Until that is done, the profile appears in matches with an Unverified label.",
  },
  {
    q: "Who pays?",
    a: "Either you or a parent. One membership covers one person and their parents, and any of you can renew it.",
  },
  {
    q: "Can my parents see my chats?",
    a: "No. Parents never see requests, chats or test answers.",
  },
];

export function CommunityView() {
  const [activeOrgId, setActiveOrgId] =
    useState<CommunityOrganization["id"]>("youth");
  const activeOrg =
    COMMUNITY_ORGANIZATIONS.find((org) => org.id === activeOrgId) ??
    COMMUNITY_ORGANIZATIONS[0];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === "#youth" || hash === "#mjssa" || hash === "#samajam") {
        setActiveOrgId(hash.slice(1) as CommunityOrganization["id"]);
        document
          .getElementById("fellowships")
          ?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (!hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <div className="bg-white text-[#2a2825]">
      {/* Hero */}
      <section className="relative flex min-h-[clamp(440px,62vh,580px)] flex-col justify-end overflow-hidden bg-[#141312]">
        <Image
          src="/images/jacobite/gallery-6.jpg"
          alt="Parish families, youth, and faithful of the Jacobite Syriac Orthodox Church"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100f]/90 via-[#12100f]/50 to-[#12100f]/25"
        />
        <div className="jsc-container relative pb-12 pt-28 sm:pb-16">
          <h1 className="max-w-[700px] text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
            Community &amp; Fellowships
          </h1>
          <p className="mt-4 max-w-[600px] text-[16px] leading-[1.65] text-white/90 sm:text-[18px]">
            Spiritual organizations for youth, children, and women across our
            parishes — alongside the official Church matrimony portal connecting
            families in faith.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#fellowships"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 text-[14px] font-bold text-[#181716] transition-colors hover:bg-[#f2ede4]"
            >
              Explore Fellowships
            </a>
            <a
              href="#matrimony"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/45 bg-[#141312]/45 px-6 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-[#141312]/75"
            >
              Church Matrimony
            </a>
          </div>
        </div>
      </section>

      {/* Official Community Organizations */}
      <section
        id="fellowships"
        className="scroll-mt-24 border-b border-[#e6e0d6] bg-[#f8f6f2] py-16 sm:py-24"
      >
        <div className="jsc-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]">
              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[38px]">
                Spiritual Organizations
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#55524d]">
                Rooted in the Apostolic tradition under the Holy See of Antioch
                and the Catholicos of India, our parish fellowships serve every
                generation.
              </p>
            </div>
            <Link
              href="/churches"
              className="inline-flex min-h-[44px] w-fit items-center justify-center rounded-md border border-[#d6cec0] bg-white px-5 text-[14px] font-semibold text-[#181716] transition-colors hover:border-[#7d1422] hover:text-[#7d1422]"
            >
              Find a Local Parish
            </Link>
          </div>

          {/* Organization Selector Tabs */}
          <div
            role="tablist"
            aria-label="Community organizations"
            className="mt-10 flex flex-wrap gap-2 border-b border-[#dfd8cc]"
          >
            {COMMUNITY_ORGANIZATIONS.map((org) => {
              const selected = org.id === activeOrg.id;
              return (
                <button
                  key={org.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`org-panel-${org.id}`}
                  onClick={() => setActiveOrgId(org.id)}
                  className={`cursor-pointer border-b-2 px-4 py-3 text-[15px] font-semibold transition-colors sm:px-5 ${
                    selected
                      ? "border-[#7d1422] text-[#7d1422]"
                      : "border-transparent text-[#55524d] hover:text-[#181716]"
                  }`}
                >
                  {org.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Active Organization Panel — Balanced Full-Width Layout */}
          <div
            id={`org-panel-${activeOrg.id}`}
            role="tabpanel"
            className="mt-10 space-y-12"
          >
            {/* Top Row: Photo + Quick Facts | Overview + History */}
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#e8e2d8]">
                  <Image
                    src={activeOrg.image}
                    alt={activeOrg.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 rounded-xl border border-[#e3dcd0] bg-white p-6">
                  {activeOrg.emblem && (
                    <div className="mb-5 flex items-center gap-4 border-b border-[#ece7de] pb-5">
                      <Image
                        src={activeOrg.emblem}
                        alt={activeOrg.emblemAlt ?? activeOrg.name}
                        width={56}
                        height={56}
                        className="h-14 w-14 shrink-0 object-contain"
                      />
                      <p className="text-[14px] font-semibold leading-[1.4] text-[#181716]">
                        Official Association Emblem
                      </p>
                    </div>
                  )}

                  <dl className="m-0 space-y-3.5 text-[14px]">
                    <div>
                      <dt className="font-semibold text-[#6a655e]">Origin</dt>
                      <dd className="mt-0.5 text-[#181716]">
                        {activeOrg.foundedNote}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#6a655e]">
                        Central Office
                      </dt>
                      <dd className="mt-0.5 text-[#181716]">
                        {activeOrg.headquarters}
                      </dd>
                    </div>
                    {activeOrg.motto && (
                      <div>
                        <dt className="font-semibold text-[#6a655e]">Motto</dt>
                        <dd className="mt-0.5 italic text-[#181716]">
                          &ldquo;{activeOrg.motto}&rdquo;
                        </dd>
                      </div>
                    )}
                  </dl>

                  <blockquote className="mt-5 border-l-2 border-[#7d1422] pl-4 text-[14px] leading-[1.6] text-[#3a3835]">
                    &ldquo;{activeOrg.scripture.quote}&rdquo;
                    <footer className="mt-1.5 font-semibold text-[#7d1422]">
                      {activeOrg.scripture.reference}
                    </footer>
                  </blockquote>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-[26px] font-bold leading-[1.18] tracking-[-0.015em] text-[#181716] sm:text-[32px]">
                  {activeOrg.name}
                </h3>
                <p className="mt-2 text-[16px] text-[#6a655e]">
                  {activeOrg.subtitle}
                </p>

                <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#3a3835]">
                  {activeOrg.intro.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#e0d9cc] pt-7">
                  <h4 className="text-[20px] font-bold text-[#181716]">
                    History &amp; Establishment
                  </h4>
                  <div className="mt-3 space-y-4 text-[15px] leading-[1.7] text-[#3a3835]">
                    {activeOrg.history.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Row: Full-Width Objectives & Mission */}
            <div className="border-t border-[#e0d9cc] pt-10">
              <h4 className="text-[22px] font-bold text-[#181716]">
                {activeOrg.objectivesHeading}
              </h4>
              <div
                className={`mt-6 grid gap-5 sm:grid-cols-2 ${
                  activeOrg.objectives.length === 4
                    ? "lg:grid-cols-4"
                    : "lg:grid-cols-3"
                }`}
              >
                {activeOrg.objectives.map((obj) => (
                  <div
                    key={obj.title}
                    className="rounded-xl border border-[#e3dcd0] bg-white p-6"
                  >
                    <h5 className="text-[16px] font-bold text-[#181716]">
                      {obj.title}
                    </h5>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#55524d]">
                      {obj.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Full-Width Balanced 2-Column Split */}
            <div className="grid gap-8 border-t border-[#e0d9cc] pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-8 lg:col-span-6">
                <div>
                  <h4 className="text-[20px] font-bold text-[#181716]">
                    {activeOrg.structureHeading}
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#3a3835]">
                    {activeOrg.structure}
                  </p>
                </div>

                <div className="border-t border-[#e0d9cc] pt-7">
                  <h4 className="text-[20px] font-bold text-[#181716]">
                    Vision &amp; Future
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#3a3835]">
                    {activeOrg.vision}
                  </p>
                  {activeOrg.closingVerse && (
                    <p className="mt-4 text-[15px] italic text-[#55524d]">
                      &ldquo;{activeOrg.closingVerse.quote}&rdquo;{" "}
                      <span className="font-semibold not-italic text-[#7d1422]">
                        — {activeOrg.closingVerse.reference}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
                  <h4 className="text-[20px] font-bold text-[#181716]">
                    {activeOrg.listHeading}
                  </h4>
                  <ul className="mt-4 space-y-2.5 pl-5 text-[15px] leading-[1.6] text-[#3a3835]">
                    {activeOrg.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {activeOrg.listFootnote && (
                    <p className="mt-5 border-t border-[#ece7de] pt-4 text-[14px] leading-[1.65] text-[#6a655e]">
                      {activeOrg.listFootnote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Matrimony Section (integrated from /matrimony) */}
      <section id="matrimony" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="jsc-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#181716] sm:text-[42px]">
                Find someone who shares your faith.
              </h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-[1.65] text-[#55524d] sm:text-[17px]">
                Our Church matrimony portal brings families and individuals
                together in trust. Families can begin the search together, while
                the choice and every conversation remain yours.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/matrimony/register"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#7d1422] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#5f0f19]"
                >
                  Register
                </Link>
                <Link
                  href="/matrimony"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#d6cec0] bg-white px-6 text-[14px] font-semibold text-[#181716] transition-colors hover:border-[#7d1422] hover:text-[#7d1422]"
                >
                  Open Matrimony
                </Link>
              </div>
              <p className="mt-5 text-[14px] text-[#6a655e]">
                Already registered?{" "}
                <Link
                  href="/matrimony/login"
                  className="font-semibold text-[#7d1422] underline underline-offset-4 hover:text-[#5b0d17]"
                >
                  Log in to Matrimony
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="divide-y divide-[#e5dfd5] border-y border-[#e5dfd5]">
                {MATRIMONY_STEPS.map((step) => (
                  <div
                    key={step.title}
                    className="grid gap-1.5 py-6 sm:grid-cols-[170px_1fr] sm:gap-6"
                  >
                    <h3 className="text-[19px] font-bold text-[#181716]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-[#55524d]">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* For Parents & Roles */}
          <div className="mt-16 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 rounded-xl bg-[#5b0d17] p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <h3 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-white sm:text-[32px]">
                  For parents
                </h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-white/85">
                  Create your account, pay, and add your son&rsquo;s or
                  daughter&rsquo;s basic details. We give you a private link to
                  send them.
                </p>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/85">
                  They finish the profile and take both tests. After that you
                  can help with the search.
                </p>
              </div>
              <Link
                href="/matrimony/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 text-[14px] font-bold text-[#181716] transition-colors hover:bg-[#f4f0e8]"
              >
                Register
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {MATRIMONY_ROLES.map((role) => (
                <div
                  key={role.title}
                  className="rounded-xl border border-[#e3dcd0] bg-[#f8f6f2] p-6 sm:p-8"
                >
                  <h4 className="text-[18px] font-bold leading-[1.3] text-[#181716]">
                    {role.title}
                  </h4>
                  <ul className="m-0 mt-4 list-none divide-y divide-[#e3dcd0] p-0">
                    {role.items.map((item) => (
                      <li
                        key={item}
                        className="py-3 text-[15px] leading-[1.5] text-[#3a3835] first:pt-0 last:pb-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Membership Plans */}
          <div className="mt-16 border-t border-[#e5dfd5] pt-14">
            <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h3 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[34px]">
                Membership
              </h3>
              <p className="max-w-[440px] text-[15px] leading-[1.65] text-[#55524d]">
                You or your parents can pay. Every plan includes both tests,
                matches, requests and chat.
              </p>
            </div>
            <ul className="m-0 grid list-none overflow-hidden rounded-xl border border-[#e3dcd0] bg-white p-0 divide-[#e3dcd0] max-md:divide-y md:grid-cols-3 md:divide-x">
              {PLANS.map((plan) => (
                <li
                  key={plan.id}
                  className="flex items-end justify-between gap-4 p-6 sm:p-8 md:block"
                >
                  <h4 className="text-[17px] font-bold text-[#181716]">
                    {plan.months} months
                  </h4>
                  <div className="max-md:text-right">
                    <p className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#181716] md:mt-4 md:text-[42px]">
                      {formatRupees(plan.price)}
                    </p>
                    <p className="mt-1 text-[14px] text-[#6a655e]">
                      {formatRupees(Math.round(plan.price / plan.months))} a
                      month
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/matrimony/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#7d1422] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#5f0f19]"
              >
                Begin Registration
              </Link>
              <Link
                href="/matrimony"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#d6cec0] bg-white px-6 text-[14px] font-semibold text-[#181716] transition-colors hover:border-[#7d1422] hover:text-[#7d1422]"
              >
                Open Matrimony App
              </Link>
            </div>
          </div>

          {/* Common Questions */}
          <div className="mt-16 grid gap-8 border-t border-[#e5dfd5] pt-14 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h3 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[32px]">
                Common questions
              </h3>
              <p className="mt-3 text-[15px] text-[#55524d]">
                Already registered?{" "}
                <Link
                  href="/matrimony/login"
                  className="font-semibold text-[#7d1422] underline underline-offset-4 hover:text-[#5b0d17]"
                >
                  Log in
                </Link>
              </p>
            </div>
            <div className="divide-y divide-[#e0d9cc] border-y border-[#e0d9cc] lg:col-span-8">
              {MATRIMONY_FAQ.map(({ q, a }) => (
                <details key={q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold text-[#181716] transition-colors hover:text-[#7d1422] [&::-webkit-details-marker]:hidden">
                    {q}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 8"
                      className="h-2 w-3 shrink-0 fill-none stroke-[#7d1422] stroke-2 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    >
                      <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
                    </svg>
                  </summary>
                  <p className="max-w-[640px] pb-6 text-[15px] leading-[1.65] text-[#55524d]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
