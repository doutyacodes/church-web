"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePreviewToast } from "../PreviewToastContext";
import { answerRequest, endConnection, removeParent, sendMessage, submitForReview, withdrawRequest } from "@/lib/matrimony/actions";
import { formatDate, getPlan } from "@/lib/matrimony/plans";
import type { ChatMessage, ChatSummary, Details, DocumentKind, MatchSummary, MembershipInfo, ParentAccess, PersonSummary, Photo, RequestItem, Result, Verification } from "@/lib/matrimony/types";
import { sendFile, shrinkImage } from "@/lib/matrimony/upload-client";
import { MatchList } from "./Matches";
import { PhotoManager } from "./Photos";
import { AddParentForm, DetailsForm, ParentRow, ParentRules, PaymentForm } from "./Registration";
import { StepPage } from "./Layouts";
import { ActionLink, Avatar, Button, Dialog, Facts, FormError, Message, Notice, PageSection, VerifiedLabel, When, emptyClass, h2Class, inputClass, linkClass, panelClass, useRun } from "./ui";

/* ---------- Requests ---------- */

function RequestRow({ request: r, children }: { request: RequestItem; children: React.ReactNode }) {
  return (
    <li className={`${panelClass} flex flex-wrap items-start gap-x-5 gap-y-4 sm:!p-6`}>
      <Avatar name={r.name} src={r.photo} className="h-[84px] w-[72px] rounded-lg text-[24px]" />
      <div className="min-w-0 flex-1 basis-[200px]">
        <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[19px] font-bold tracking-[-0.01em] text-[#181716]">
          <Link href={`/matrimony/matches/${r.id}`} className="transition-colors hover:text-[#7d1422]">{r.name}, {r.age}</Link>
          <VerifiedLabel verified={r.verified} />
        </h3>
        <p className="mt-1 text-[15.5px]">{r.profession} · {r.place}</p>
        {r.note && <p className="mt-3 whitespace-pre-line break-words rounded-lg bg-[#f4f0e8] px-4 py-3 text-[15.5px] leading-[1.55] text-[#181716]">{r.direction === "sent" ? "You wrote: " : ""}{r.note}</p>}
        <p className="mt-2 text-[14px] text-[#6a655e]"><When at={r.at} /></p>
      </div>
      <div className="flex w-full gap-3 sm:w-auto">{children}</div>
    </li>
  );
}

export function Requests({ requests }: { requests: RequestItem[] }) {
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const received = requests.filter((r) => r.direction === "received" && r.status === "pending");
  const sent = requests.filter((r) => r.direction === "sent" && r.status !== "accepted");
  const connected = requests.filter((r) => r.status === "accepted");
  const list = "m-0 list-none space-y-4 p-0";
  return (
    <PageSection title="Requests" intro="Only you can see these. Your parents cannot.">
      <h2 className={`${h2Class} mb-4`}>Waiting for your answer</h2>
      {received.length ? <ul className={list}>{received.map((r) => (
        <RequestRow key={r.id} request={r}>
          <Button className="!px-6" disabled={pending} onClick={() => run(() => answerRequest(r.id, true), () => notify(`You are now connected with ${r.firstName}`))}>Accept<span className="sr-only"> {r.firstName}</span></Button>
          <Button outline className="!px-6" disabled={pending} onClick={() => run(() => answerRequest(r.id, false), () => notify("Request declined"))}>Decline<span className="sr-only"> {r.firstName}</span></Button>
        </RequestRow>
      ))}</ul> : <p className={emptyClass}>No requests are waiting.</p>}
      <h2 className={`${h2Class} mb-4 mt-10`}>Sent by you</h2>
      {sent.length ? <ul className={list}>{sent.map((r) => (
        <RequestRow key={r.id} request={r}>
          {r.status === "pending" ? <Button outline className="!px-6" disabled={pending} onClick={() => run(() => withdrawRequest(r.id), () => notify("Request withdrawn"))}>Withdraw<span className="sr-only"> request to {r.firstName}</span></Button> : <span className="text-[15px] font-semibold text-[#6a655e]">Not accepted</span>}
        </RequestRow>
      ))}</ul> : <p className={emptyClass}>You have no open requests. <Link href="/matrimony/matches" className={linkClass}>See your matches</Link></p>}
      <h2 className={`${h2Class} mb-4 mt-10`}>Connected</h2>
      {connected.length ? <ul className={list}>{connected.map((r) => (
        <RequestRow key={r.id} request={r}><ActionLink href={`/matrimony/messages/${r.id}`}>Open Chat</ActionLink></RequestRow>
      ))}</ul> : <p className={emptyClass}>Once a request is accepted, you can chat.</p>}
    </PageSection>
  );
}

/* ---------- Messages ---------- */

export function MessageList({ chats }: { chats: ChatSummary[] }) {
  return (
    <PageSection title="Messages" intro="Chats are private to the two of you.">
      {chats.length ? (
        <ul className="m-0 list-none divide-y divide-[#ece8e1] overflow-hidden rounded-xl border border-[#e3dcd0] bg-white p-0">
          {chats.map((c) => (
            <li key={c.id}>
              <Link href={`/matrimony/messages/${c.id}`} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#fbf9f5] sm:gap-5 sm:px-7 sm:py-5">
                <Avatar name={c.name} src={c.photo} className="h-[56px] w-[56px] rounded-full text-[18px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[18px] font-bold tracking-[-0.01em] text-[#181716]">{c.name}</span>
                  <span className={`mt-0.5 block truncate text-[15.5px] ${c.unread ? "font-semibold text-[#181716]" : ""}`}>{c.last ? `${c.last.mine ? "You: " : ""}${c.last.text}` : "Say hello"}</span>
                </span>
                {c.unread > 0 && <span className="shrink-0 rounded-full bg-[#7d1422] px-3 py-1 text-[13px] font-bold text-white">{c.unread} new</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : <Message title="No chats yet" action={<ActionLink href="/matrimony/matches">See Your Matches</ActionLink>}>A chat opens when you and another person have accepted the connection.</Message>}
    </PageSection>
  );
}

const CHECK_EVERY = 4000;

export function Chat({ person, messages: first }: { person: PersonSummary; messages: ChatMessage[] }) {
  const { id, name, firstName, photo } = person;
  const router = useRouter();
  const { notify } = usePreviewToast();
  const { run, go, pending } = useRun();
  const [messages, setMessages] = useState(first);
  const [draft, setDraft] = useState("");
  const [ending, setEnding] = useState(false);
  const [closed, setClosed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const newest = useRef(0);
  const lastId = messages.at(-1)?.id ?? 0;

  const append = (news: ChatMessage[]) => setMessages((all) => {
    const known = new Set(all.map((m) => m.id));
    const fresh = news.filter((m) => !known.has(m.id));
    return fresh.length ? [...all, ...fresh].sort((a, b) => a.id - b.id) : all;
  });

  useEffect(() => {
    newest.current = lastId;
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lastId]);

  // Looks for new messages while the chat is open and the tab is in view.
  useEffect(() => {
    if (closed) return;
    let stopped = false;
    let timer: number | undefined;
    const check = async () => {
      if (document.visibilityState === "visible") {
        const reply = await fetch(`/api/matrimony/messages/${id}?after=${newest.current}`).then((r) => r.json()).catch(() => null);
        if (stopped) return;
        if (reply?.ok) {
          append(reply.messages);
          if (reply.closed) setClosed(true);
          // Brings the number on the Messages tab up to date.
          if (reply.wasUnread) router.refresh();
        }
      }
      if (!stopped) timer = window.setTimeout(check, CHECK_EVERY);
    };
    check();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [id, closed, router]);

  const send = () => {
    const text = draft.trim();
    if (!text || pending) return;
    // The text stays in the box until the server has it.
    run(() => sendMessage(id, text), ({ message }) => { append([message]); setDraft(""); });
  };
  return (
    <section className="bg-[#f4f0e8] pb-10 pt-5 sm:pb-16 sm:pt-8">
      <div className="mx-auto max-w-[860px] px-3 sm:px-8">
        <Link href="/matrimony/messages" className={`${linkClass} ml-2 sm:ml-0`}>‹ All messages</Link>
        <div className="mt-4 flex h-[max(440px,calc(100dvh-250px))] flex-col overflow-hidden rounded-xl border border-[#e3dcd0] bg-white">
          <div className="flex items-center gap-3.5 border-b border-[#ece8e1] px-4 py-3 sm:px-6 sm:py-4">
            <Avatar name={name} src={photo} className="h-[48px] w-[48px] rounded-full text-[16px]" />
            <h1 className="min-w-0 flex-1 truncate text-[19px] font-bold tracking-[-0.01em] text-[#181716] sm:text-[22px]"><Link href={`/matrimony/matches/${id}`} className="transition-colors hover:text-[#7d1422]">{name}</Link></h1>
            {!closed && <button type="button" className={`${linkClass} !text-[14px]`} onClick={() => setEnding(true)}>End<span className="max-sm:sr-only"> Connection</span></button>}
          </div>
          <div ref={scroller} tabIndex={0} role="log" aria-label="Messages" className="flex-1 space-y-3 overflow-y-auto bg-[#fbf9f5] p-4 sm:p-6">
            <p className="mb-5 text-center text-[14px] text-[#6a655e]">Only you and {firstName} can read this chat.</p>
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.mine ? "items-end" : "items-start"}`}>
                <p className={`max-w-[82%] whitespace-pre-wrap break-words rounded-xl px-4 py-2.5 text-[16px] leading-[1.5] ${m.mine ? "rounded-br-sm bg-[#7d1422] text-white" : "rounded-bl-sm border border-[#e3dcd0] bg-white text-[#181716]"}`}><span className="sr-only">{m.mine ? "You" : firstName}: </span>{m.text}</p>
                <p className="mt-1 text-[13px] text-[#6a655e]"><When at={m.at} /></p>
              </div>
            ))}
          </div>
          {closed ? <div className="border-t border-[#ece8e1] p-4"><Notice><strong>This chat has been closed.</strong> You are no longer connected with {firstName}.</Notice></div> : (
            <form className="flex items-end gap-3 border-t border-[#ece8e1] p-3 sm:p-4" onSubmit={(e) => { e.preventDefault(); send(); }}>
              <textarea rows={1} value={draft} maxLength={2000} onChange={(e) => setDraft(e.target.value)} aria-label={`Message ${firstName}`} placeholder={`Write to ${firstName}`} className={`${inputClass} max-h-[140px] flex-1 resize-none [field-sizing:content]`}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} />
              <Button type="submit" disabled={!draft.trim() || pending} className="!min-h-[50px] !w-auto">Send</Button>
            </form>
          )}
        </div>
      </div>
      <Dialog open={ending} onClose={() => setEnding(false)} title={`End your connection with ${firstName}?`}>
        <p className="mb-6">The chat closes for both of you. {firstName} will not be told why.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button disabled={pending} onClick={() => run(() => endConnection(id), () => { setEnding(false); notify("Connection ended"); go("/matrimony/messages"); })}>End Connection</Button>
          <Button outline onClick={() => setEnding(false)}>Keep Chatting</Button>
        </div>
      </Dialog>
    </section>
  );
}

export function NoChat() {
  return <Message page title="There is no chat to show" action={<ActionLink href="/matrimony/messages">All Messages</ActionLink>}>You can chat only after a connection request has been accepted.</Message>;
}

/* ---------- Shortlist ---------- */

export function IndividualShortlist({ mine, parents }: { mine: MatchSummary[]; parents: MatchSummary[] }) {
  return (
    <PageSection title="Shortlist">
      <h2 className={`${h2Class} mb-4`}>Saved by you</h2>
      {mine.length ? <MatchList matches={mine} viewer="individual" /> : <p className={emptyClass}>Nothing saved yet. The other person is not told when you shortlist them.</p>}
      <h2 className={`${h2Class} mb-4 mt-10`}>Picked by your parents</h2>
      {parents.length ? <MatchList matches={parents} viewer="individual" /> : <p className={emptyClass}>When a parent shortlists someone, you will see them here.</p>}
    </PageSection>
  );
}

/* ---------- Profile and account ---------- */

const VERIFY_TEXT: Record<Verification, string> = {
  unverified: "Add an identity document and a church letter.",
  pending: "We are checking your documents.",
  changes: "Our team has asked for a change.",
  verified: "Your profile is verified.",
};

interface MyProfileProps {
  name: string;
  age: number;
  about: string;
  facts: [string, string][];
  photos: Photo[];
  maxPhotos: number;
  verification: Verification;
  parents: number;
  membership: MembershipInfo | null;
}

export function MyProfile({ name, age, about, facts, photos, maxPhotos, verification, parents, membership: m }: MyProfileProps) {
  const main = photos.find((p) => p.main) ?? photos[0];
  const cards = [
    { title: "Verification", text: VERIFY_TEXT[verification], href: "/matrimony/verification", label: verification === "verified" ? "View" : "Open Verification" },
    { title: "Parents’ Access", text: parents ? `${parents} ${parents === 1 ? "parent" : "parents"} added.` : "No parents added.", href: "/matrimony/parents", label: "Manage Access" },
    { title: "Membership", text: m ? `${m.active ? "Active until" : "Ended on"} ${formatDate(m.endsOn)}.` : "No membership yet.", href: "/matrimony/membership", label: "Manage Membership" },
  ];
  return (
    <PageSection title="My Profile" intro="This is what other members see." action={<ActionLink outline href="/matrimony/profile/edit">Edit Details</ActionLink>}>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <PhotoManager photos={photos} max={maxPhotos} />
          <div className={panelClass}>
            <div className="mb-6 flex flex-wrap items-center gap-5">
              <Avatar name={name} src={main?.thumb ?? null} className="h-[88px] w-[88px] rounded-full text-[30px]" />
              <div className="min-w-0"><h2 className="mb-2 text-[24px] font-bold tracking-[-0.015em] text-[#181716]">{name}, {age}</h2><VerifiedLabel verified={verification === "verified"} /></div>
            </div>
            {about && <p className="mb-6 max-w-[640px] whitespace-pre-line break-words text-[17px] leading-[1.65]">{about}</p>}
            <Facts items={facts} />
          </div>
        </div>
        <ul className="m-0 list-none divide-y divide-[#ece8e1] rounded-xl border border-[#e3dcd0] bg-white p-0 px-5 sm:px-7">
          {cards.map((c) => <li key={c.title} className="py-5 sm:py-6"><h2 className="text-[18px] font-bold text-[#181716]">{c.title}</h2><p className="mb-3 mt-1 text-[15.5px] leading-[1.55]">{c.text}</p><Link href={c.href} className={linkClass}>{c.label}</Link></li>)}
        </ul>
      </div>
    </PageSection>
  );
}

export function EditProfile({ details, verified }: { details: Details; verified: boolean }) {
  const { notify } = usePreviewToast();
  return (
    <StepPage back={TO_PROFILE} title="Edit your details" intro="This is what other members see on your profile." note={verified && "Your profile is verified. If you change your name, date of birth or church, our team has to check it again."}>
      <DetailsForm
        mode="edit"
        details={details}
        submitLabel="Save Changes"
        onSaved={(go, recheck) => { notify("Profile saved", recheck ? "It is labelled Unverified until our team has checked the change." : undefined); go("/matrimony/profile"); }}
      />
      <p className="mt-6"><Link href="/matrimony/profile" className={linkClass}>Cancel</Link></p>
    </StepPage>
  );
}

const TO_PROFILE = { href: "/matrimony/profile", label: "My Profile" };

const DOCS: { kind: DocumentKind; title: string; text: string }[] = [
  { kind: "id", title: "Photo identity document", text: "Passport, driving licence or voter ID. The name and birth date must match your profile." },
  { kind: "church", title: "Letter from your church", text: "A membership or baptism letter, signed by your priest or pastor." },
];

export function VerificationPage({ status, note, sent }: { status: Verification; note: string; sent: Partial<Record<DocumentKind, { name: string }>> }) {
  const { notify } = usePreviewToast();
  const { run, pending, error } = useRun();
  const [picked, setPicked] = useState<Partial<Record<DocumentKind, File>>>({});
  const [round, setRound] = useState(0);
  const done = status === "verified";
  const ready = DOCS.every((d) => picked[d.kind] || sent[d.kind]);
  const changed = Object.keys(picked).length > 0;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    run(async (): Promise<Result> => {
      for (const { kind } of DOCS) {
        const file = picked[kind];
        if (!file) continue;
        const smaller = file.type.startsWith("image/") ? await shrinkImage(file, 2200) : file;
        const saved = await sendFile("/api/matrimony/documents", smaller, { kind, name: file.name });
        if (!saved.ok) return saved;
      }
      return submitForReview();
    }, () => { setPicked({}); setRound(round + 1); notify("Sent for review"); }, true);
  };
  return (
    <StepPage bare back={TO_PROFILE} title="Verification" intro="A person from our team checks your documents. Other members never see them." note={!done && "Until then your profile stays visible in matches, with an Unverified label."}>
        {done && <Notice><strong>Your profile is verified.</strong> Other members see the Verified label.</Notice>}
        {status === "pending" && <Notice><strong>We are checking your documents.</strong> Your profile stays visible and is labelled Unverified until we finish.</Notice>}
        {status === "changes" && <Notice warn><strong>Please send a new document.</strong> {note}</Notice>}
        {!done && (
          <form className="space-y-5" onSubmit={submit}>
            {DOCS.map((d) => (
              <div key={d.kind} className={panelClass}>
                <label htmlFor={`doc-${d.kind}`} className={`${h2Class} mb-1 block`}>{d.title}</label>
                <p className="mb-4 text-[15.5px] leading-[1.6]">{d.text}</p>
                {sent[d.kind] && <p className="mb-4 break-all text-[15.5px]"><strong>Sent:</strong> {sent[d.kind]?.name}</p>}
                <input id={`doc-${d.kind}`} key={round} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => { const file = e.target.files?.[0]; if (file) setPicked((p) => ({ ...p, [d.kind]: file })); }} className="block w-full text-[16px] file:mr-4 file:cursor-pointer file:rounded-md file:border file:border-solid file:border-[#d8d0c3] file:bg-white file:px-5 file:py-2.5 file:text-[15px] file:font-bold file:text-[#181716] hover:file:border-[#7d1422] hover:file:text-[#7d1422]" />
              </div>
            ))}
            <FormError>{error}</FormError>
            <Button type="submit" disabled={!ready || pending || (status === "pending" && !changed)}>{pending ? "Sending…" : "Send for Review"}</Button>
            <p className="text-[14px] text-[#6a655e]">PDF, JPG, PNG or WebP, up to 4 MB each. Your documents are stored encrypted.</p>
          </form>
        )}
    </StepPage>
  );
}

export function ParentsAccess({ parents }: { parents: ParentAccess[] }) {
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const [removing, setRemoving] = useState<ParentAccess | null>(null);
  return (
    <StepPage back={TO_PROFILE} title="Parents’ access" intro="Decide who can help with your search. Each parent gets their own login.">
      <div className="space-y-6">
        <ParentRules />
        {parents.map((p) => <ParentRow key={p.id} parent={p} onRemove={() => setRemoving(p)} />)}
        <h2 className={h2Class}>{parents.length ? "Add another parent" : "Add a parent"}</h2>
        <AddParentForm />
      </div>
      <Dialog open={!!removing} onClose={() => setRemoving(null)} title={`Remove ${removing?.name ?? ""}?`}>
        <p className="mb-6">{removing?.joined ? "Their login is deleted, so they can no longer see your matches or shortlist profiles." : "Their invitation link stops working."} You can invite them again later.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button disabled={pending} onClick={() => removing && run(() => removeParent(removing.id), () => { setRemoving(null); notify("Access removed"); })}>Remove Access</Button>
          <Button outline onClick={() => setRemoving(null)}>Keep Access</Button>
        </div>
      </Dialog>
    </StepPage>
  );
}

/** One membership is shared by the family, so both accounts see and can renew it. */
export function MembershipPage({ kind, name, membership: m }: { kind: "individual" | "parent"; name: string; membership: MembershipInfo }) {
  const { notify } = usePreviewToast();
  return (
    <StepPage
      back={kind === "parent" ? undefined : TO_PROFILE}
      eyebrow="Membership"
      title={m.active ? `Active until ${formatDate(m.endsOn)}` : `Ended on ${formatDate(m.endsOn)}`}
      intro={kind === "parent" ? `This covers you and ${name}. Either of you can renew it.` : "This covers you and your parents. Any of you can renew it."}
      note={<dl className="space-y-2">{[["Latest plan", `${getPlan(m.plan).months} months`], ["Paid by", m.paidBy], ["Paid on", formatDate(m.paidOn)]].map(([label, value]) => <div key={label} className="flex justify-between gap-4"><dt>{label}</dt><dd className="m-0 text-right font-semibold text-white">{value}</dd></div>)}</dl>}
    >
      <h2 className={`${h2Class} mb-5`}>{m.active ? "Add more time" : "Renew your membership"}</h2>
      {/* The key resets the form to the plan that was just paid for. */}
      <PaymentForm key={m.endsOn} renewFrom={m.endsOn} plan={m.plan} onPaid={() => { notify("Payment complete", "Your membership has been extended."); window.scrollTo({ top: 0 }); }} />
    </StepPage>
  );
}
