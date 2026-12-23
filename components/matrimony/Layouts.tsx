"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { linkClass, panelClass } from "./ui";

/* Page layouts built from the pieces of the home page. */

export const SCRIM = "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/95 via-[#121110]/45 to-[#121110]/10";

/** Church photo on one side, form on the other. */
export function PhotoForm({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section className="grid bg-white lg:min-h-[max(640px,calc(100dvh-77px))] lg:grid-cols-2">
      <div className="relative h-[200px] overflow-hidden bg-[#141312] sm:h-[260px] lg:h-auto">
        <Image src="/images/jacobite/gallery-8.jpg" alt="" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[78%_30%]" />
        <div aria-hidden="true" className={SCRIM} />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-8 sm:pb-8 lg:pb-14 lg:pl-[max(32px,calc(100%-628px))] lg:pr-12">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#dfc38e]">Matrimony</p>
          <p className="max-w-[460px] text-[24px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[30px] lg:text-[42px]">Find someone who shares your faith.</p>
          <p className="mt-4 hidden max-w-[420px] text-[15px] italic leading-[1.6] text-[#ebd4a6] lg:block">“Two are better than one; because they have a good reward for their labour.” Ecclesiastes 4:9</p>
        </div>
      </div>
      <div className="flex items-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="mx-auto w-full max-w-[420px]">
          <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[36px]">{title}</h1>
          <p className="mb-8 mt-2.5 text-[16px] leading-[1.6] text-[#55524d]">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

export interface Door {
  title: string;
  body: string;
  label: string;
  href: string;
  photo: string;
  /** Which part of the photo to keep when it is cropped. */
  focus: string;
}

/** Two large photos to choose between. The whole photo can be pressed. */
export function Doors({ title, intro, doors, children }: { title: string; intro: string; doors: Door[]; children: React.ReactNode }) {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="jsc-container">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h1 className="text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#181716] sm:text-[42px]">{title}</h1>
          <p className="max-w-[400px] text-[16px] leading-[1.6] text-[#55524d]">{intro}</p>
        </div>
        <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
          {doors.map((door) => (
            <li key={door.href} className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-xl bg-[#141312] has-focus-visible:shadow-[0_0_0_3px_#fff,0_0_0_6px_#7d1422] sm:min-h-[460px]">
              <Image src={door.photo} alt="" fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" style={{ objectPosition: door.focus }} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/95 from-15% via-[#121110]/75 via-45% to-[#121110]/5 to-85%" />
              <div className="relative p-6 sm:p-9">
                <h2 className="text-[24px] font-bold leading-[1.15] tracking-[-0.015em] text-white sm:text-[30px]">{door.title}</h2>
                <p className="mb-6 mt-2.5 max-w-[440px] text-[15.5px] leading-[1.6] text-white/85">{door.body}</p>
                <Link href={door.href} className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-[14px] font-bold text-[#181716] outline-none transition-colors after:absolute after:inset-0 group-hover:bg-[#f2ede4]">{door.label}</Link>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-x-10 gap-y-2 text-[15.5px] sm:flex-row sm:flex-wrap">{children}</div>
      </div>
    </section>
  );
}

export interface Step {
  label: string;
  done: boolean;
}

/** Steps where everything before the current one is done. */
export const stepsAt = (labels: string[], current: number): Step[] => labels.map((label, i) => ({ label, done: i < current - 1 }));

function StepList({ steps, now }: { steps: Step[]; now: number }) {
  return (
    <ol className="m-0 mt-7 hidden list-none space-y-4 border-t border-white/15 p-0 pt-7 lg:block">
      {steps.map(({ label, done }, i) => (
        <li key={label} aria-current={i === now ? "step" : undefined} className={`flex items-center gap-3.5 text-[15.5px] ${i === now ? "font-bold text-white" : done ? "text-white/85" : "text-white/60"}`}>
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${i === now ? "bg-white text-[#5b0d17]" : done ? "bg-[#ebd4a6] text-[#5b0d17]" : "border border-white/35"}`}>
            {done ? <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current stroke-2"><path d="M2 6.5 4.8 9 10 3.2" /></svg> : i + 1}
          </span>
          {label}{done && <span className="sr-only">, done</span>}
        </li>
      ))}
    </ol>
  );
}

/** Crimson panel with the heading and progress, next to a white card. */
export function StepPage({ title, intro, eyebrow, steps, note, back, bare = false, children }: {
  title: string;
  intro?: React.ReactNode;
  /** Small gold line above the title. Counts the steps when left out. */
  eyebrow?: string;
  steps?: Step[];
  /** Extra text or links at the end of the crimson panel. */
  note?: React.ReactNode;
  back?: { href: string; label: string };
  /** For content that brings its own cards. */
  bare?: boolean;
  children: React.ReactNode;
}) {
  const now = steps ? steps.findIndex((s) => !s.done) : -1;
  const line = eyebrow ?? (steps && `Step ${now + 1} of ${steps.length}`);
  return (
    <section className="min-h-[60vh] bg-[#f4f0e8] py-6 sm:py-12">
      <div className="jsc-container">
        {back && <Link href={back.href} className={`${linkClass} mb-5 inline-block`}>‹ {back.label}</Link>}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="rounded-xl bg-[#5b0d17] p-6 text-white sm:p-8 lg:sticky lg:top-[97px] lg:col-span-5">
            {line && <p className="mb-3 text-[13px] font-semibold text-[#ebd4a6]">{line}</p>}
            {steps && (
              <div aria-hidden="true" className="mb-5 flex gap-1.5 lg:hidden">
                {steps.map(({ label, done }, i) => <span key={label} className={`h-1 flex-1 rounded-full ${done || i === now ? "bg-[#ebd4a6]" : "bg-white/20"}`} />)}
              </div>
            )}
            <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-white sm:text-[34px]">{title}</h1>
            {intro && <div className="mt-3 text-[15.5px] leading-[1.6] text-white/85">{intro}</div>}
            {steps && <StepList steps={steps} now={now} />}
            {note && <div className="mt-7 border-t border-white/15 pt-6 text-[14.5px] leading-[1.6] text-white/80">{note}</div>}
          </div>
          <div className="lg:col-span-7">{bare ? <div className="space-y-5">{children}</div> : <div className={`${panelClass} sm:!p-9`}>{children}</div>}</div>
        </div>
      </div>
    </section>
  );
}
