"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { usePreviewToast } from "../PreviewToastContext";
import { reviewPerson } from "@/lib/matrimony/actions";
import type { AdminPerson, DocumentKind, Photo, Verification } from "@/lib/matrimony/types";
import { ActionLink, Avatar, Button, Dialog, Facts, FormError, Input, Message, Notice, PageSection, Select, Textarea, emptyClass, h1Class, h2Class, linkClass, panelClass, radioClass, useLater, useRun } from "./ui";

const STATUS: Record<Verification, string> = {
  pending: "Waiting for review",
  changes: "Changes requested",
  unverified: "Not submitted",
  verified: "Verified",
};

function PeopleTable({ people, caption }: { people: AdminPerson[]; caption: string }) {
  if (!people.length) return <p className={emptyClass}>No profiles to show.</p>;
  const cell = "px-3 py-4 align-top";
  return (
    <div className="overflow-x-auto rounded-xl border border-[#e3dcd0] bg-white">
      <table className="w-full border-collapse text-left text-[15.5px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-[#ece8e1] bg-[#fbf9f5] text-[14px] text-[#6a655e]">
            <th scope="col" className="px-5 py-3 font-semibold">Name</th>
            <th scope="col" className="px-3 py-3 font-semibold max-md:hidden">Church</th>
            <th scope="col" className="px-3 py-3 font-semibold max-lg:hidden">Started by</th>
            <th scope="col" className="px-3 py-3 font-semibold max-lg:hidden">Joined</th>
            <th scope="col" className="px-3 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p) => (
            <tr key={p.id} className="border-b border-[#ece8e1] last:border-0 hover:bg-[#fbf9f5]">
              <td className={`${cell} !px-5`}><Link href={`/admin/verifications/${p.id}`} className={linkClass}>{p.name}</Link><span className="block text-[14px] text-[#6a655e]">{p.city}</span></td>
              <td className={`${cell} max-md:hidden`}>{p.church}<span className="block text-[14px] text-[#6a655e]">{p.denomination}</span></td>
              <td className={`${cell} max-lg:hidden`}>{p.startedBy}</td>
              <td className={`${cell} whitespace-nowrap max-lg:hidden`}>{p.joined}</td>
              <td className={cell}>{STATUS[p.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Counts = Record<Verification, number>;

export function AdminDashboard({ counts, waiting }: { counts: Counts; waiting: AdminPerson[] }) {
  const stats: [string, number][] = [["Waiting for review", counts.pending], ["Changes requested", counts.changes], ["Verified", counts.verified], ["All profiles", Object.values(counts).reduce((a, b) => a + b, 0)]];
  return (
    <PageSection title="Dashboard">
      <ul className="m-0 mb-10 grid list-none grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#e3dcd0] bg-[#e3dcd0] p-0 lg:grid-cols-4">
        {stats.map(([label, value], i) => <li key={label} className={`p-5 sm:p-7 ${i === 0 ? "bg-[#5b0d17] text-white/85" : "bg-white"}`}><span className={`block text-[36px] font-bold leading-none tracking-[-0.02em] sm:text-[44px] ${i === 0 ? "text-white" : "text-[#181716]"}`}>{value}</span><span className="mt-2.5 block text-[15px]">{label}</span></li>)}
      </ul>
      <h2 className={`${h2Class} mb-4`}>Waiting longest</h2>
      <PeopleTable people={waiting} caption="Profiles waiting longest for review" />
      <p className="mt-6"><Link href="/admin/verifications" className={linkClass}>Open all verifications</Link></p>
    </PageSection>
  );
}

export function VerificationQueue({ status, counts, people }: { status: Verification; counts: Counts; people: AdminPerson[] }) {
  const router = useRouter();
  const path = usePathname();
  const [pending, startTransition] = useTransition();
  return (
    <PageSection title="Verifications" intro="Profiles stay visible in matches while they wait, with an Unverified label.">
      <div className="mb-6 max-w-[360px]">
        <Select label="Show" value={status} disabled={pending} onChange={(e) => { const show = e.target.value; startTransition(() => router.replace(`${path}?show=${show}`, { scroll: false })); }} options={(Object.keys(STATUS) as Verification[]).map((k) => ({ value: k, label: `${STATUS[k]} (${counts[k]})` }))} />
      </div>
      <PeopleTable people={people} caption={STATUS[status]} />
    </PageSection>
  );
}

export function AdminProfiles({ query, total, people }: { query: string; total: number; people: AdminPerson[] }) {
  const router = useRouter();
  const path = usePathname();
  const [text, setText] = useState(query);
  const [, startTransition] = useTransition();
  const later = useLater();
  const search = (value: string) => {
    setText(value);
    later(() => startTransition(() => router.replace(value.trim() ? `${path}?q=${encodeURIComponent(value.trim())}` : path, { scroll: false })), 400);
  };
  return (
    <PageSection title="All Profiles">
      <div className="mb-6 max-w-[480px]"><Input label="Search" type="search" value={text} maxLength={80} onChange={(e) => search(e.target.value)} placeholder="Name, city or church" /></div>
      <p role="status" className="mb-3 text-[#6a655e]">{total} found{total > people.length ? `, showing the newest ${people.length}. Search to narrow the list.` : ""}</p>
      <PeopleTable people={people} caption="All profiles" />
    </PageSection>
  );
}

/* ---------- Reviewing one profile ---------- */

interface ReviewProps extends AdminPerson {
  note: string;
  facts: [string, string][];
  photos: Photo[];
  documents: { kind: DocumentKind; title: string; name: string; image: boolean; url: string }[];
  ready: boolean;
}

const CHECKS = [
  "The name matches the identity document",
  "The date of birth matches the identity document",
  "The church letter is signed and names this person",
];
const PHOTO_CHECK = "The photos show the person on the identity document";

export function ReviewProfile({ person }: { person: ReviewProps }) {
  const { notify } = usePreviewToast();
  const { run, pending, error } = useRun();
  const [checked, setChecked] = useState<string[]>([]);
  const [asking, setAsking] = useState(false);
  const { id, name, status, photos, documents } = person;
  const checks = photos.length ? [...CHECKS, PHOTO_CHECK] : CHECKS;
  const main = photos.find((p) => p.main);
  return (
    <section className="bg-[#f8f6f2] pb-14 pt-6 sm:pb-20 sm:pt-8">
      <div className="jsc-container">
        <Link href="/admin/verifications" className={linkClass}>‹ Verifications</Link>
        <div className="mb-8 mt-5 flex flex-wrap items-center gap-5">
          <Avatar name={name} src={main?.thumb ?? null} />
          <div><h1 className={h1Class}>{name}</h1><p className="mt-1.5 text-[15.5px]">{STATUS[status]} · Joined {person.joined.toLowerCase()} · Started by {person.startedBy === "Parent" ? "a parent" : "the individual"}</p></div>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-5">
            <section className={panelClass}>
              <h2 className={`${h2Class} mb-4`}>Documents</h2>
              {documents.length ? (
                <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
                  {documents.map((d) => (
                    <li key={d.kind} className="rounded-lg border border-[#e3dcd0] p-4">
                      <strong className="block text-[16.5px] text-[#181716]">{d.title}</strong>
                      <span className="break-all">{d.name}</span>
                      {d.image ? (
                        // eslint-disable-next-line @next/next/no-img-element -- private file that must not go through the image cache
                        <a href={d.url} target="_blank" rel="noopener noreferrer"><img src={d.url} alt={`${d.title} of ${name}`} className="mt-3 h-[180px] w-full rounded-md bg-[#f4f0e8] object-contain" /></a>
                      ) : <span className="mt-3 flex h-[180px] items-center justify-center rounded-md bg-[#f4f0e8] text-[15.5px] text-[#6a655e]">PDF document</span>}
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-3 inline-block`}>Open<span className="sr-only"> {d.title}</span></a>
                    </li>
                  ))}
                </ul>
              ) : <Notice warn><strong>No documents yet.</strong> The profile is visible in matches with an Unverified label.</Notice>}
            </section>
            {photos.length > 0 && (
              <section className={panelClass}>
                <h2 className={`${h2Class} mb-4`}>Profile photos</h2>
                <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- already resized when it was uploaded */}
                  {photos.map((p, i) => <li key={p.id}><a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.url} alt={`Photo ${i + 1} of ${name}`} className="aspect-[4/5] w-full rounded-lg bg-[#ece5d8] object-cover" /></a></li>)}
                </ul>
              </section>
            )}
            <section className={panelClass}>
              <h2 className={`${h2Class} mb-4`}>Profile details</h2>
              <Facts items={person.facts} />
              <p className="mt-5 text-[14px] text-[#6a655e]">Test answers, requests and chats are not shown to admins.</p>
            </section>
          </div>
          <aside className={`${panelClass} lg:sticky lg:top-[97px]`}>
            <h2 className={`${h2Class} mb-3`}>Decision</h2>
            {status === "verified" ? (
              <><p className="mb-5">This profile is verified. Members see the Verified label.</p><Button outline className="sm:!w-full" disabled={pending} onClick={() => run(() => reviewPerson(id, "pending", ""), () => notify("Verification removed", "The profile is back in the queue."))}>Remove Verification</Button></>
            ) : !person.ready ? <p>You can decide once both documents have been sent.</p> : (
              <>
                {status === "changes" && <div className="mb-4"><Notice warn><strong>You asked for:</strong> {person.note}</Notice></div>}
                <p className="mb-3">Confirm each point before verifying.</p>
                <ul className="m-0 mb-6 list-none space-y-3 p-0">
                  {checks.map((c) => <li key={c}><label className="flex cursor-pointer items-start gap-3 text-[15.5px] leading-[1.5] text-[#181716]"><input type="checkbox" checked={checked.includes(c)} onChange={(e) => setChecked((l) => (e.target.checked ? [...l, c] : l.filter((x) => x !== c)))} className={`${radioClass} mt-1`} />{c}</label></li>)}
                </ul>
                <div className="space-y-3">
                  <Button className="sm:!w-full" disabled={pending || checks.some((c) => !checked.includes(c))} onClick={() => run(() => reviewPerson(id, "verified", ""), () => { setChecked([]); notify(`${name} is now verified`); })}>Verify Profile</Button>
                  <Button outline className="sm:!w-full" disabled={pending} onClick={() => setAsking(true)}>Ask for Changes</Button>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
      <Dialog open={asking} onClose={() => setAsking(false)} title="What needs to change?">
        <form className="space-y-4" onSubmit={(e) => {
          e.preventDefault();
          const note = String(new FormData(e.currentTarget).get("note"));
          run(() => reviewPerson(id, "changes", note), () => { setAsking(false); notify("Changes requested"); }, true);
        }}>
          <Textarea label={`Message to ${name}`} name="note" required maxLength={400} hint="Say which document, and what is wrong with it." />
          <FormError>{error}</FormError>
          <div className="flex flex-col gap-3 sm:flex-row"><Button type="submit" disabled={pending}>Send</Button><Button outline onClick={() => setAsking(false)}>Cancel</Button></div>
        </form>
      </Dialog>
    </section>
  );
}

export function NoSuchPerson() {
  return <Message page title="Profile not found" action={<ActionLink href="/admin/profiles">All Profiles</ActionLink>}>It may have been removed.</Message>;
}
