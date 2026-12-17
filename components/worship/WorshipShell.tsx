"use client";

import React from "react";
import { SectionShell } from "../section/SectionShell";
import { PillLink } from "../section/PillLink";
import { PageForm } from "../PageForm";

const TABS = [
  { label: "What Is Worship?", href: "/worship" },
  { label: "Life.Church Switch", href: "/worship/lcswitch" },
  { label: "Albums", href: "/worship/albums" },
  { label: "Life.Church Worship", href: "/worship/lcworship" },
];

export function WorshipShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="Worship" tabs={TABS} accent="#191a18" tint="#f6f6f6">
      {children}
    </SectionShell>
  );
}

const PLATFORMS = [
  { label: "Spotify", href: "https://open.spotify.com" },
  { label: "Apple Music", href: "https://music.apple.com" },
  { label: "YouTube Music", href: "https://music.youtube.com" },
  { label: "Amazon Music", href: "https://music.amazon.com" },
];

export function Platforms({ tone = "onLight" }: { tone?: "onDark" | "onLight" }) {
  return (
    <ul className="list-none m-0 p-0 flex flex-wrap justify-center gap-3">
      {PLATFORMS.map((p) => (
        <li key={p.label}>
          <PillLink href={p.href} tone={tone} outline className="!px-6">
            {p.label}
          </PillLink>
        </li>
      ))}
    </ul>
  );
}

export function SignupBand({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
      <div className="max-w-[560px] mx-auto px-4 text-center">
        <h2 className="text-[30px] sm:text-[38px] font-black leading-[1.1] text-[#191a18] mb-3">
          {title}
        </h2>
        <p className="text-[18px] leading-[1.55] text-[#404041] mb-7">{body}</p>
        <PageForm
          fields={[
            { name: "email", label: "Email address", type: "email", required: true },
          ]}
          submitLabel="Subscribe"
          successTitle="You’re on the list"
        />
      </div>
    </section>
  );
}
