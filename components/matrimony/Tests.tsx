"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePreviewToast } from "../PreviewToastContext";
import { finishTest, saveAnswer, saveDealbreakers } from "@/lib/matrimony/actions";
import { MAX_DEALBREAKERS, QUESTIONS } from "@/lib/matrimony/questions";
import type { TestName } from "@/lib/matrimony/types";
import { StepPage } from "./Layouts";
import { ActionLink, Bar, Button, FormError, Message, choiceClass, h2Class, linkClass, panelClass, radioClass, useRun } from "./ui";

interface Progress {
  answered: number;
  total: number;
  done: boolean;
}

export function TestsOverview({ personality, compatibility }: { personality: Progress; compatibility: Progress }) {
  const done = personality.done && compatibility.done;
  const tests = [
    { ...personality, href: "/matrimony/tests/personality", title: "Personality Test", locked: false, text: "How you recharge, make decisions and plan your days. Choose the answer that sounds more like you." },
    { ...compatibility, href: "/matrimony/tests/compatibility", title: "Compatibility Test", locked: !personality.done, text: "Faith, family, money, home and disagreements. You can also mark up to three answers you could not accept, and people who gave them are left out of your matches." },
  ];
  return (
    <StepPage
      bare
      eyebrow={done ? "Finished" : `${tests.filter((t) => t.done).length} of 2 finished`}
      title={done ? "Both tests are finished" : "Two tests before your matches"}
      intro={done ? "Your matches are ready." : "Your matches come only from these answers. There are no right ones, so answer as yourself. You can stop and come back at any time."}
      note="Your answers are private. Your parents and other members never see them."
    >
      {tests.map((t) => (
        <div key={t.href} className={panelClass}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className={h2Class}>{t.title}</h2>
            <p className="text-[14px] text-[#6a655e]">{t.total} questions{!t.done && t.answered > 0 && ` · ${t.answered} answered`}</p>
          </div>
          <p className="mb-5 mt-2 text-[16px] leading-[1.6]">{t.text}</p>
          {t.answered > 0 && !t.done && <Bar value={Math.round((t.answered / t.total) * 100)} label={`${t.title} progress`} className="mb-5" />}
          {t.done ? <p className="font-bold text-[#255c39]">Finished</p>
            : t.locked ? <p className="text-[#6a655e]">Opens after the personality test</p>
            : <ActionLink href={t.href}>{t.answered ? "Continue" : "Start"}</ActionLink>}
        </div>
      ))}
      {done && <ActionLink href="/matrimony/matches">See My Matches</ActionLink>}
    </StepPage>
  );
}

/** One question per screen. Each answer is saved as it is chosen, so leaving is safe. */
export function QuestionRunner({ test, saved, flagged = [] }: { test: TestName; saved: Record<number, number>; flagged?: number[] }) {
  const questions = QUESTIONS[test];
  const title = test === "personality" ? "Personality test" : "Compatibility test";
  const { notify } = usePreviewToast();
  const { run, go, pending, error } = useRun();
  const [answers, setAnswers] = useState(saved);
  const [dealbreakers, setDealbreakers] = useState(flagged);
  const [index, setIndex] = useState(() => {
    const first = questions.findIndex((q) => !saved[q.id]);
    return first === -1 ? questions.length - 1 : first;
  });
  const heading = useRef<HTMLLegendElement>(null);
  const question = questions[index];
  const chosen = answers[question.id];
  const last = index === questions.length - 1;
  const flaggedHere = dealbreakers.some((id) => question.options.some((o) => o.id === id));

  const turnTo = (to: number) => {
    setIndex(to);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => heading.current?.focus());
  };
  /** Saves in the background. Nothing is lost if one fails, because finishing sends every answer again. */
  const save = async (work: () => Promise<{ ok: boolean; error?: string }>) => {
    const result = await work().catch(() => ({ ok: false, error: undefined }));
    if (!result.ok) notify("Not saved yet", result.error ?? "We will send this answer again when you finish.");
  };
  const choose = (optionId: number) => {
    setAnswers({ ...answers, [question.id]: optionId });
    // Your own answer cannot also be your deal-breaker.
    setDealbreakers(dealbreakers.filter((d) => d !== optionId));
    save(() => saveAnswer(test, question.id, optionId));
  };
  const toggle = (optionId: number) => {
    const next = dealbreakers.includes(optionId) ? dealbreakers.filter((d) => d !== optionId) : [...dealbreakers, optionId];
    setDealbreakers(next);
    save(() => saveDealbreakers(next));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosen) return;
    if (!last) return turnTo(index + 1);
    const missing = questions.findIndex((q) => !answers[q.id]);
    if (missing >= 0) return turnTo(missing);
    run(() => finishTest(test, answers, dealbreakers), ({ next }) => go(next), true);
  };

  return (
    <section className="min-h-[70vh] bg-[#f4f0e8] pb-14 pt-6 sm:pb-20 sm:pt-12">
      <form className="mx-auto max-w-[780px] px-5" onSubmit={submit}>
        <div className="mb-3 flex items-baseline justify-between gap-4 text-[14px]">
          <h1 className="font-bold text-[#7d1422]">{title}</h1>
          <p className="text-[#6a655e]">Question {index + 1} of {questions.length}</p>
        </div>
        <Bar value={Math.round(((index + (chosen ? 1 : 0)) / questions.length) * 100)} label={`${title} progress`} className="mb-8 sm:mb-10" />
        <fieldset className="min-w-0">
          <legend ref={heading} tabIndex={-1} className="mb-6 text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-[#181716] outline-none sm:mb-8 sm:text-[36px]">{question.text}</legend>
          <div className="space-y-3">
            {question.options.map((o) => {
              const picked = chosen === o.id;
              const flaggedThis = dealbreakers.includes(o.id);
              const blocked = !flaggedThis && (flaggedHere || dealbreakers.length >= MAX_DEALBREAKERS);
              return (
                <div key={o.id} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <label className={`${choiceClass} flex min-h-[60px] flex-1 items-center gap-4 px-5 py-4 text-[17px] text-[#181716]`}>
                    <input type="radio" name={`q-${question.id}`} value={o.id} checked={picked} onChange={() => choose(o.id)} className={radioClass} />
                    {o.text}
                  </label>
                  {test === "compatibility" && (
                    <button
                      type="button"
                      aria-pressed={flaggedThis}
                      disabled={picked || blocked}
                      onClick={() => toggle(o.id)}
                      className={`min-h-[40px] shrink-0 cursor-pointer self-end rounded-md border px-4 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 sm:w-[124px] sm:self-auto ${picked ? "invisible max-sm:hidden" : ""} ${flaggedThis ? "border-[#181716] bg-[#181716] text-white" : "border-[#d8d0c3] bg-transparent text-[#4a4744] enabled:hover:border-[#181716] enabled:hover:text-[#181716]"}`}
                    >
                      Deal-breaker
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
        {test === "compatibility" && <p className="mt-5 text-[15.5px] leading-[1.6]"><strong className="text-[#181716]">{dealbreakers.length} of {MAX_DEALBREAKERS} deal-breakers used.</strong> Mark an answer you could not accept from a partner, one per question. Anyone who gave it is left out of your matches, and you out of theirs.</p>}
        {error && <div className="mt-6"><FormError>{error}</FormError></div>}
        <div className="mt-8 flex gap-3">
          <Button outline disabled={index === 0 || pending} onClick={() => turnTo(index - 1)}>Back</Button>
          <Button type="submit" disabled={!chosen || pending}>{pending ? "Please wait…" : last ? "Finish" : "Next"}</Button>
        </div>
        <p className="mt-6"><Link href="/matrimony/tests" className={linkClass}>Save and finish later</Link></p>
      </form>
    </section>
  );
}

export function TestFinished({ href, label }: { href: string; label: string }) {
  return <Message page title="You have finished this test" action={<ActionLink href={href}>{label}</ActionLink>}>Your answers are saved and cannot be changed, so scores stay fair to everyone.</Message>;
}

export function PersonalityResult({ title, summary, finished }: { title: string; summary: string; finished: boolean }) {
  const next = finished ? { href: "/matrimony/matches", label: "See My Matches" } : { href: "/matrimony/tests/compatibility", label: "Start the Compatibility Test" };
  return (
    <section className="bg-[#f4f0e8] py-6 sm:py-14">
      <div className="jsc-container">
        <div className="mx-auto max-w-[860px] rounded-xl bg-[#5b0d17] p-7 text-white sm:p-14">
          <p className="mb-4 text-[14px] font-semibold text-[#ebd4a6]">Personality test finished</p>
          <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[52px]">{title}</h1>
          <p className="mb-8 mt-5 max-w-[560px] text-[17px] leading-[1.65] text-white/90 sm:text-[19px]">{summary}</p>
          <Link href={next.href} className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 text-[15px] font-bold text-[#181716] transition-colors hover:bg-[#f4f0e8] max-sm:w-full">{next.label}</Link>
        </div>
      </div>
    </section>
  );
}

export function TestsComplete({ name, personality, dealbreakers, matches, hasParents }: { name: string; personality: string; dealbreakers: { topic: string; answer: string }[]; matches: number; hasParents: boolean }) {
  const compared = matches === 0 ? "There is nobody to show yet. Matches appear as more people finish their tests." : `You have ${matches} ${matches === 1 ? "match" : "matches"} so far. More appear as people finish their tests.`;
  return (
    <StepPage
      eyebrow="Both tests finished"
      title={matches ? `Thank you, ${name}. Your matches are ready.` : `Thank you, ${name}. Both tests are finished.`}
      intro={compared}
      note={hasParents && "Your parents can now see your matches too, but not your answers."}
    >
      <h2 className={h2Class}>Your personality</h2>
      <p className="mt-2 text-[16px]">{personality}</p>
      <h2 className={`${h2Class} mt-7 border-t border-[#ece8e1] pt-7`}>Your deal-breakers</h2>
      {dealbreakers.length > 0 && <p className="mt-1.5 text-[15.5px] leading-[1.6]">Anyone who gave one of these answers is left out of your matches.</p>}
      {dealbreakers.length ? (
        <dl className="mt-3 space-y-3">
          {dealbreakers.map((d) => <div key={d.topic}><dt className="text-[14px] text-[#6a655e]">{d.topic}</dt><dd className="m-0 text-[16px] font-semibold text-[#181716]">{d.answer}</dd></div>)}
        </dl>
      ) : <p className="mt-2 text-[16px]">None</p>}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ActionLink href="/matrimony/matches">See My Matches</ActionLink>
        <ActionLink outline href="/matrimony/profile">Add Photos to My Profile</ActionLink>
      </div>
    </StepPage>
  );
}
