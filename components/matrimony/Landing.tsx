import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PLANS, formatRupees } from "@/lib/matrimony/plans";
import { COMPATIBILITY_QUESTIONS, PERSONALITY_QUESTIONS } from "@/lib/matrimony/questions";
import { SCRIM } from "./Layouts";
import { ActionLink, linkClass } from "./ui";

const STEPS = [
  { title: "Register", body: "Start for yourself, or as a parent for your son or daughter. Choose a 3, 6 or 12 month plan." },
  { title: "Take two tests", body: `${PERSONALITY_QUESTIONS.length} questions on personality and ${COMPATIBILITY_QUESTIONS.length} on the life you want. Your matches come from your answers.` },
  { title: "Connect", body: "Send a request to someone you would like to know. When they accept, you can chat." },
];

const ROLES = [
  { title: "Parents can", items: ["View matches and profiles", "Search and use filters", "Shortlist the profiles they like", "Pay for or renew the membership"] },
  { title: "Only your son or daughter can", items: ["Take the two tests", "Send and answer requests", "Read and write in chats", "Decide who to connect with"] },
];

const FAQ = [
  { q: "Who can take the tests?", a: "Only the person who is getting married. A parent cannot take them for a son or daughter." },
  { q: "What does Unverified mean?", a: "Our team checks each profile against an identity document and a church letter. Until that is done, the profile appears in matches with an Unverified label." },
  { q: "Who pays?", a: "Either you or a parent. One membership covers one person and their parents, and any of you can renew it." },
  { q: "Can my parents see my chats?", a: "No. Parents never see requests, chats or test answers." },
];

const heading = "text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[38px]";

export function MatrimonyLanding() {
  return (
    <>
      <section className="relative flex min-h-[clamp(480px,calc(100dvh-141px),620px)] flex-col justify-end overflow-hidden bg-[#141312]">
        <Image src="/images/jacobite/gallery-6.jpg" alt="" fill preload sizes="100vw" className="object-cover object-[55%_30%]" />
        <div aria-hidden="true" className={SCRIM} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#121110]/85 via-[#121110]/35 to-transparent md:block" />
        <div className="jsc-container relative pb-9 pt-24 sm:pb-12">
          <h1 className="max-w-[620px] text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[54px]">Find someone who shares your faith.</h1>
          <p className="mb-6 mt-4 max-w-[500px] text-[16px] leading-[1.6] text-white/90 sm:text-[17px]">Families can begin the search together. The choice, and every conversation, is yours.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/matrimony/register/individual" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 text-[15px] font-bold text-[#181716] transition-colors hover:bg-[#f2ede4]">Register for Myself</Link>
            <Link href="/matrimony/register/parent" className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/45 bg-[#141312]/40 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-[#141312]/75">Register as a Parent</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className={heading}>How it works</h2>
            <p className="mt-3 max-w-[360px] text-[16px] leading-[1.65] text-[#55524d]">Every match comes from the answers of the two people themselves.</p>
          </div>
          <ol className="m-0 list-none divide-y divide-[#e5dfd5] border-y border-[#e5dfd5] p-0 lg:col-span-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[44px_1fr] gap-x-4 py-6 sm:grid-cols-[72px_200px_1fr] sm:items-baseline sm:py-8">
                <span aria-hidden="true" className="text-[28px] font-bold leading-none text-[#7d1422] sm:text-[36px]">{i + 1}</span>
                <h3 className="text-[20px] font-bold text-[#181716] sm:text-[22px]">{step.title}</h3>
                <p className="col-start-2 mt-1.5 text-[16px] leading-[1.65] sm:col-start-3 sm:mt-0">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-[#e3dcd0] bg-[#f4f0e8] py-14 sm:py-20">
        <div className="jsc-container grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 rounded-xl bg-[#5b0d17] p-6 text-white sm:p-9 lg:col-span-5">
            <div>
              <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-white sm:text-[34px]">For parents</h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-white/85">Create your account, pay, and add your son’s or daughter’s basic details. We give you a private link to send them.</p>
              <p className="mt-3 text-[16px] leading-[1.65] text-white/85">They finish the profile and take both tests. After that you can help with the search.</p>
            </div>
            <Link href="/matrimony/register/parent" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 text-[15px] font-bold text-[#181716] transition-colors hover:bg-[#f4f0e8]">Register as a Parent</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {ROLES.map((role) => (
              <div key={role.title} className="rounded-xl border border-[#e3dcd0] bg-white p-6 sm:p-8">
                <h3 className="text-[19px] font-bold leading-[1.3] text-[#181716]">{role.title}</h3>
                <ul className="m-0 mt-4 list-none divide-y divide-[#ece8e1] p-0">
                  {role.items.map((item) => <li key={item} className="py-3 text-[16px] leading-[1.5] first:pt-0 last:pb-0">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="jsc-container">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h2 className={heading}>Membership</h2>
            <p className="max-w-[440px] text-[16px] leading-[1.65] text-[#55524d]">You or your parents can pay. Every plan includes both tests, matches, requests and chat.</p>
          </div>
          <ul className="m-0 grid list-none overflow-hidden rounded-xl border border-[#e3dcd0] p-0 max-md:divide-y md:grid-cols-3 md:divide-x divide-[#e3dcd0]">
            {PLANS.map((plan) => (
              <li key={plan.id} className="flex items-end justify-between gap-4 p-6 sm:p-8 md:block">
                <h3 className="text-[17px] font-bold text-[#181716]">{plan.months} months</h3>
                <div className="max-md:text-right">
                  <p className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#181716] md:mt-4 md:text-[44px]">{formatRupees(plan.price)}</p>
                  <p className="mt-1 text-[15px] text-[#6a655e]">{formatRupees(Math.round(plan.price / plan.months))} a month</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7"><ActionLink href="/matrimony/register">Register</ActionLink></div>
        </div>
      </section>

      <section className="border-t border-[#e3dcd0] bg-[#f8f6f2] py-14 sm:py-20">
        <div className="jsc-container grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className={heading}>Common questions</h2>
            <p className="mt-3 text-[16px]">Already registered? <Link href="/matrimony/login" className={linkClass}>Log in</Link></p>
          </div>
          <div className="divide-y divide-[#e0d9cc] border-y border-[#e0d9cc] lg:col-span-8">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold text-[#181716] transition-colors hover:text-[#7d1422] sm:text-[18px] [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg aria-hidden="true" viewBox="0 0 12 8" className="h-2 w-3 shrink-0 fill-none stroke-[#7d1422] stroke-2 transition-transform group-open:rotate-180 motion-reduce:transition-none"><path d="m1.5 1.5 4.5 4.5 4.5-4.5" /></svg>
                </summary>
                <p className="max-w-[640px] pb-6 text-[16px] leading-[1.65]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
