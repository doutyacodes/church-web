"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePreviewToast } from "../PreviewToastContext";
import { answerRequest, sendRequest, setShortlisted, withdrawRequest } from "@/lib/matrimony/actions";
import { DENOMINATIONS, EDUCATION, LANGUAGES, STATES } from "@/lib/matrimony/options";
import { NO_FILTERS, QUALITY_LABEL, type MatchDetails, type MatchFilters, type MatchSummary, type Viewer } from "@/lib/matrimony/types";
import { ActionLink, Avatar, Bar, Button, Dialog, Facts, Input, Message, Notice, PageSection, Select, Textarea, VerifiedLabel, chipClass, emptyClass, h2Class, linkClass, panelClass, useLater, useRun } from "./ui";

const base = (viewer: Viewer) => (viewer === "parent" ? "/matrimony/parent/matches" : "/matrimony/matches");

function useShortlist(person: MatchSummary) {
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const on = person.shortlisted;
  const toggle = () => run(() => setShortlisted(person.id, !on), () => notify(on ? `${person.firstName} removed from the shortlist` : `${person.firstName} added to the shortlist`));
  return { on, toggle, pending };
}

const REQUEST_LABEL = {
  received: { pending: "Wants to connect", accepted: "Connected", declined: "Declined" },
  sent: { pending: "Request sent", accepted: "Connected", declined: "Not accepted" },
};

/** The photo with the score under it, then who they are and what you can do. */
function MatchCard({ match: m, viewer }: { match: MatchSummary; viewer: Viewer }) {
  const shortlist = useShortlist(m);
  const href = `${base(viewer)}/${m.id}`;
  return (
    <li className="flex gap-4 rounded-xl border border-[#e3dcd0] bg-white p-4 transition-colors hover:border-[#7d1422] sm:gap-6 sm:p-5">
      <div className="w-[108px] shrink-0 self-start overflow-hidden rounded-lg sm:w-[140px]">
        <Avatar name={m.name} src={m.photo} className="h-[124px] w-full text-[34px] sm:h-[156px] sm:text-[44px]" />
        <p className="bg-[#5b0d17] py-2 text-center text-[14px] font-semibold leading-none text-white"><span className="text-[17px] font-bold">{m.overall}%</span> match</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[19px] font-bold leading-[1.25] tracking-[-0.01em] text-[#181716] sm:text-[22px]"><Link href={href} className="transition-colors hover:text-[#7d1422]">{m.name}, {m.age}</Link></h3>
        <p className="mt-1.5 text-[15.5px] leading-[1.5]">{m.profession}<br />{m.place}</p>
        <p className="text-[15.5px] leading-[1.5] text-[#6a655e]">{m.denomination}</p>
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
          <li><VerifiedLabel verified={m.verified} /></li>
          <li className={chipClass}>{QUALITY_LABEL[m.quality]}</li>
          {m.connection && <li className={chipClass}>{REQUEST_LABEL[m.connection.direction][m.connection.status]}</li>}
          {m.parentsPick && <li className={chipClass}>Parents’ pick</li>}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-4">
          <Link href={href} className={linkClass}>View Profile<span className="sr-only"> of {m.firstName}</span></Link>
          <button type="button" aria-pressed={shortlist.on} disabled={shortlist.pending} onClick={shortlist.toggle} className={`${linkClass} !text-[#181716] hover:!text-[#7d1422]`}>{shortlist.on ? "Remove from Shortlist" : "Shortlist"}<span className="sr-only"> {m.firstName}</span></button>
        </div>
      </div>
    </li>
  );
}

export function MatchList({ matches, viewer }: { matches: MatchSummary[]; viewer: Viewer }) {
  return <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-2">{matches.map((m) => <MatchCard key={m.id} match={m} viewer={viewer} />)}</ul>;
}

/** Shown in place of matches until both mandatory tests are finished. */
export function MatchesLocked({ viewer, name, joined }: { viewer: Viewer; name: string; joined: boolean }) {
  return viewer === "individual" ? (
    <Message page title="Finish both tests to see your matches" action={<ActionLink href="/matrimony/tests">Go to the Tests</ActionLink>}>Every match comes from your personality and compatibility answers.</Message>
  ) : (
    <Message page title={`Waiting for ${name}`} action={<ActionLink href="/matrimony/parent">{joined ? "See Progress" : "Share the Link Again"}</ActionLink>}>
      Matches appear here as soon as {name} has finished both tests. Nobody else can take them.
    </Message>
  );
}

/* ---------- Search ---------- */

const AGES = [{ value: "18-25", label: "18 to 25" }, { value: "26-30", label: "26 to 30" }, { value: "31-35", label: "31 to 35" }, { value: "36-99", label: "36 and over" }];
const EXTRA = ["state", "motherTongue", "education", "quality", "verified", "sort"] as const;

export function MatchSearch({ viewer, name, filters, total, matches, pageSize }: { viewer: Viewer; name: string; filters: MatchFilters; total: number; matches: MatchSummary[]; pageSize: number }) {
  const router = useRouter();
  const [f, setF] = useState(filters);
  const [more, setMore] = useState(() => EXTRA.some((key) => filters[key] !== NO_FILTERS[key]));
  const [pending, startTransition] = useTransition();
  const later = useLater();

  /** The filters live in the address, so the back button and shared links keep them. */
  const load = (next: MatchFilters, show?: number) => {
    const query = new URLSearchParams(Object.entries(next).filter(([key, value]) => value && value !== NO_FILTERS[key as keyof MatchFilters]));
    if (show) query.set("show", String(show));
    startTransition(() => router.replace(`${base(viewer)}${query.size ? `?${query}` : ""}`, { scroll: false }));
  };
  const change = (next: MatchFilters, wait = 0) => {
    setF(next);
    later(() => load(next), wait);
  };
  const field = (key: keyof MatchFilters, wait?: number) => ({ value: f[key], onChange: (e: { target: { value: string } }) => change({ ...f, [key]: e.target.value }, wait) });
  const filtered = Object.keys(NO_FILTERS).some((key) => key !== "sort" && filters[key as keyof MatchFilters]);

  return (
    <PageSection title={viewer === "parent" ? `Matches for ${name}` : "Your Matches"}>
      <form onSubmit={(e) => { e.preventDefault(); change(f); }} aria-label="Match filters" className={panelClass}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input label="Search" type="search" placeholder="Name, profession, church or city" maxLength={80} {...field("q", 400)} />
          <Select label="Age" placeholder="Any age" options={AGES} {...field("age")} />
          <Select label="Denomination" placeholder="Any denomination" options={DENOMINATIONS} {...field("denomination")} />
          {more && <>
            <Select label="State" placeholder="Any state" options={STATES} {...field("state")} />
            <Select label="Mother tongue" placeholder="Any language" options={LANGUAGES} {...field("motherTongue")} />
            <Select label="Education" placeholder="Any education" options={EDUCATION} {...field("education")} />
            <Select label="Match" placeholder="Any match" options={[{ value: "exceptional", label: "Exceptional (80% and up)" }, { value: "great", label: "Great (60 to 79%)" }]} {...field("quality")} />
            <Select label="Verification" placeholder="Everyone" options={[{ value: "yes", label: "Verified only" }]} {...field("verified")} />
            <Select label="Sort by" options={[{ value: "match", label: "Best match" }, { value: "new", label: "Newest" }, { value: "young", label: "Youngest" }]} {...field("sort")} />
          </>}
        </div>
        <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className={`${linkClass} mt-4`}>{more ? "Fewer filters" : "More filters"}</button>
      </form>
      <h2 role="status" className={`${h2Class} mb-4 mt-9`}>
        Ranked by {viewer === "parent" ? `${name}’s` : "your"} two tests
        <span className="ml-2.5 text-[16px] font-normal tracking-normal text-[#6a655e]">{total} found</span>
      </h2>
      <div aria-busy={pending} className={`transition-opacity ${pending ? "opacity-50" : ""}`}>
        {matches.length ? <MatchList matches={matches} viewer={viewer} /> : filtered ? (
          <p className={emptyClass}>No one matches those filters. <button type="button" className={linkClass} onClick={() => change(NO_FILTERS)}>Clear filters</button></p>
        ) : (
          <p className={emptyClass}>There are no matches yet. They appear here as more people finish their tests.</p>
        )}
        {matches.length < total && <div className="mt-8 flex justify-center"><Button outline disabled={pending} onClick={() => load(filters, matches.length + pageSize)}>Show More</Button></div>}
      </div>
    </PageSection>
  );
}

/* ---------- One profile ---------- */

/** Connection controls. Only ever rendered for the individual. */
function ConnectPanel({ person }: { person: MatchDetails }) {
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const [writing, setWriting] = useState(false);
  const { id, firstName: name, request } = person;
  if (request?.status === "accepted") {
    return <><p className="mb-3">You and {name} are connected.</p><ActionLink href={`/matrimony/messages/${id}`} className="!w-full">Open Chat</ActionLink></>;
  }
  if (request?.status === "pending" && request.direction === "received") {
    return (
      <>
        <p className="mb-2 font-semibold text-[#181716]">{name} would like to connect with you.</p>
        {request.note && <p className="mb-4 whitespace-pre-line break-words rounded-lg bg-[#f4f0e8] px-4 py-3 text-[15.5px]">{request.note}</p>}
        <div className="flex gap-3">
          <Button className="!px-4 sm:!w-full" disabled={pending} onClick={() => run(() => answerRequest(id, true), () => notify(`You are now connected with ${name}`))}>Accept</Button>
          <Button outline className="!px-4 sm:!w-full" disabled={pending} onClick={() => run(() => answerRequest(id, false), () => notify("Request declined"))}>Decline</Button>
        </div>
      </>
    );
  }
  if (request?.status === "pending") {
    return <><p className="mb-3"><strong>Request sent.</strong> Chat opens if {name} accepts.</p><Button outline className="sm:!w-full" disabled={pending} onClick={() => run(() => withdrawRequest(id), () => notify("Request withdrawn"))}>Withdraw Request</Button></>;
  }
  if (request?.direction === "sent") return <p>{name} did not accept your request.</p>;
  return (
    <>
      {request && <p className="mb-3">You declined {name}’s request. You can still send one yourself.</p>}
      <Button className="sm:!w-full" onClick={() => setWriting(true)}>Send a Request</Button>
      <Dialog open={writing} onClose={() => setWriting(false)} title={`Connect with ${name}`}>
        <form className="space-y-5" onSubmit={(e) => {
          e.preventDefault();
          const note = String(new FormData(e.currentTarget).get("note"));
          run(() => sendRequest(id, note), () => { setWriting(false); notify(`Request sent to ${name}`); });
        }}>
          <Textarea label="Add a short note (optional)" name="note" maxLength={300} hint="Please leave out phone numbers and addresses." />
          <p>Your parents will not see this request.</p>
          <div className="flex flex-col gap-3 sm:flex-row"><Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send Request"}</Button><Button outline onClick={() => setWriting(false)}>Cancel</Button></div>
        </form>
      </Dialog>
    </>
  );
}

function Pictures({ person }: { person: MatchDetails }) {
  const [shown, setShown] = useState(0);
  const { photos, name, firstName } = person;
  const current = photos[shown] ?? photos[0];
  if (!current) return <Avatar name={name} src={null} className="h-[200px] w-full text-[72px] lg:h-[260px]" />;
  return (
    <div className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element -- already resized when it was uploaded */}
      <img src={current.url} alt={`Photo of ${firstName}`} className="aspect-[4/5] max-h-[560px] w-full bg-[#ece5d8] object-cover" />
      {photos.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-[#121110]/70 to-transparent pb-4 pt-10">
          {photos.map((photo, i) => (
            <button key={photo.id} type="button" aria-label={`Show photo ${i + 1} of ${photos.length}`} aria-pressed={photo === current} onClick={() => setShown(i)} className={`h-[52px] w-[52px] cursor-pointer overflow-hidden rounded-md border-2 ${photo === current ? "border-white" : "border-transparent opacity-75 hover:opacity-100"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- already resized when it was uploaded */}
              <img src={photo.thumb} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function MatchProfile({ person: p, viewer, name }: { person: MatchDetails; viewer: Viewer; name: string }) {
  const shortlist = useShortlist(p);
  const byParent = viewer === "parent";
  return (
    <section className="bg-[#f8f6f2] pb-14 pt-6 sm:pb-20 sm:pt-8">
      <div className="jsc-container">
        <Link href={base(viewer)} className={linkClass}>‹ All matches</Link>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-6">
          <aside className="overflow-hidden rounded-xl border border-[#e3dcd0] bg-white lg:sticky lg:top-[97px]">
            <Pictures person={p} />
            <div className="p-5 sm:p-6">
              <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[30px]">{p.name}, {p.age}</h1>
              <p className="mb-3 mt-1.5 text-[16px] leading-[1.5]">{p.profession}<br />{p.place}</p>
              <VerifiedLabel verified={p.verified} />
              <div className="mt-6 space-y-3 border-t border-[#ece8e1] pt-6">
                {!byParent && <ConnectPanel person={p} />}
                <Button outline={!byParent || shortlist.on} aria-pressed={shortlist.on} disabled={shortlist.pending} className="sm:!w-full" onClick={shortlist.toggle}>{shortlist.on ? "Remove from Shortlist" : "Add to Shortlist"}</Button>
                {byParent && <p className="pt-1 text-[14.5px] leading-[1.55]">{name} sees your shortlist. Only {name} can send a connection request.</p>}
              </div>
            </div>
          </aside>
          <div className="space-y-5">
            {!p.verified && <Notice warn><strong>Unverified profile.</strong> Our team has not finished checking {p.firstName}’s documents. Take extra care with personal details.</Notice>}
            <section className="rounded-xl bg-[#5b0d17] p-6 text-white sm:p-9">
              <h2 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[26px]">How {byParent ? name : "you"} and {p.firstName} match</h2>
              <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-[auto_1fr] sm:items-center">
                <p><span className="block text-[64px] font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-[84px]">{p.overall}%</span><span className="mt-2 block text-[16px] font-semibold text-[#ebd4a6]">{QUALITY_LABEL[p.quality]}</span></p>
                <div className="space-y-4 border-white/15 sm:border-l sm:pl-10">
                  {([["Personality test", p.personalityScore], ["Compatibility test", p.compatibilityScore]] as const).map(([label, score]) => (
                    <div key={label}><p className="mb-2 flex justify-between gap-3 text-[15.5px]"><span className="text-white/85">{label}</span><strong className="text-white">{score}%</strong></p><Bar onDark value={score} label={label} /></div>
                  ))}
                </div>
              </div>
            </section>
            <section className={panelClass}>
              <h2 className={`${h2Class} mb-5`}>How close your answers are</h2>
              <ul className="m-0 grid list-none gap-x-10 gap-y-5 p-0 sm:grid-cols-2">
                {p.areas.map(({ label, score }) => (
                  <li key={label}><p className="mb-2 flex justify-between gap-3 text-[15.5px]"><span>{label}</span><strong className="text-[#181716]">{score}%</strong></p><Bar value={score} label={label} /></li>
                ))}
              </ul>
            </section>
            <section className={panelClass}>
              <h2 className={`${h2Class} mb-3`}>About {p.firstName}</h2>
              {p.about && <p className="mb-4 max-w-[640px] whitespace-pre-line break-words text-[17px] leading-[1.65]">{p.about}</p>}
              <p className="text-[16px]"><span className="text-[#6a655e]">Personality:</span> <strong className="text-[#181716]">{p.personality}</strong></p>
              {p.interests.length > 0 && <ul aria-label="Interests" className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">{p.interests.map((i) => <li key={i} className={chipClass}>{i}</li>)}</ul>}
            </section>
            <section className={panelClass}>
              <h2 className={`${h2Class} mb-5`}>Details</h2>
              <Facts items={p.facts} />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NoSuchMatch({ viewer }: { viewer: Viewer }) {
  return <Message page title="This profile is not in the matches" action={<ActionLink href={base(viewer)}>Back to Matches</ActionLink>}>It may have been removed, or the link may be incomplete.</Message>;
}
