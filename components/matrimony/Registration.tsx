"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePreviewToast } from "../PreviewToastContext";
import { acceptChildInvite, acceptParentInvite, inviteParent, pay, registerIndividual, registerParent, renewInvite, saveDetails } from "@/lib/matrimony/actions";
import { DENOMINATIONS, EDUCATION, HEIGHTS, LANGUAGES, STATES, adultDobLimit, formatHeight } from "@/lib/matrimony/options";
import { PLANS, addMonths, formatDate, formatRupees, getPlan, type PlanId } from "@/lib/matrimony/plans";
import { COMPATIBILITY_QUESTIONS, PERSONALITY_QUESTIONS } from "@/lib/matrimony/questions";
import { RELATIONS, type Details, type ParentAccess } from "@/lib/matrimony/types";
import { Doors, StepPage, stepsAt } from "./Layouts";
import { ActionLink, Button, CopyLink, Facts, FormError, Input, Notice, PasswordFields, Select, Textarea, choiceClass, h2Class, linkClass, panelClass, radioClass, useOrigin, useReady, useRun } from "./ui";

type Kind = "parent" | "individual";
const STEPS = {
  parent: ["Your login", "Membership", "Their details", "Invitation link"],
  individual: ["Your login", "Membership", "Your details", "Your parents", "Two tests"],
};

const sameTwice = (form: FormData) => form.get("password") === form.get("repeat");

/* ---------- Who is registering ---------- */

const DOORS = [
  { title: "I am looking for my life partner", body: "Create your profile, take two tests and meet people who share your faith. You can add your parents if you like.", label: "Register for Myself", href: "/matrimony/register/individual", photo: "/images/jacobite/gallery-8.jpg", focus: "74% 40%" },
  { title: "I am a parent", body: "Start the profile for your son or daughter, then send them a link to finish it. You can view matches and shortlist.", label: "Register as a Parent", href: "/matrimony/register/parent", photo: "/images/jacobite/gallery-6.jpg", focus: "60% 40%" },
];

export function RegisterChoice() {
  return (
    <Doors title="Who is registering?" intro="Each person gets their own login, so choose the one that describes you." doors={DOORS}>
      <p>Already registered? <Link href="/matrimony/login" className={linkClass}>Log in</Link></p>
      <p>Did your parent send you a link? Open that link instead. Your profile has already been started.</p>
    </Doors>
  );
}

/** The last row of a two-column form. */
function FormEnd({ error, children }: { error: string; children: React.ReactNode }) {
  return <div className="space-y-5 pt-1 sm:col-span-2"><FormError>{error}</FormError>{children}</div>;
}

/* ---------- Account ---------- */

export function AccountStep({ kind }: { kind: Kind }) {
  const { run, leave, pending, error } = useRun();
  const [mismatch, setMismatch] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!sameTwice(form)) return setMismatch(true);
    run(() => (kind === "parent" ? registerParent(form) : registerIndividual(form)), ({ next }) => leave(next), true);
  };
  return (
    <StepPage
      steps={stepsAt(STEPS[kind], 1)}
      title={kind === "parent" ? "Create your parent account" : "Create your account"}
      intro={kind === "parent" ? "This login is yours. Your son or daughter will create a separate one." : "Start with your login. You will add your profile details after payment."}
      note={<>Already registered? <Link href="/matrimony/login" className="font-bold text-white underline underline-offset-4">Log in</Link></>}
    >
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        {kind === "parent" ? (
          <>
            <Input label="Your full name" name="name" autoComplete="name" maxLength={120} required />
            <Select label="You are the" name="relation" options={RELATIONS} />
          </>
        ) : (
          <>
            <Input label="First name" name="firstName" autoComplete="given-name" maxLength={60} required />
            <Input label="Last name" name="lastName" autoComplete="family-name" maxLength={60} required />
          </>
        )}
        <Input label="Email" name="email" type="email" autoComplete="email" maxLength={190} required />
        <Input label="Mobile number" name="phone" type="tel" autoComplete="tel" maxLength={30} required />
        <PasswordFields mismatch={mismatch} onEdit={() => setMismatch(false)} />
        <FormEnd error={error}><Button type="submit" disabled={pending}>{pending ? "Please wait…" : "Continue to Payment"}</Button></FormEnd>
      </form>
    </StepPage>
  );
}

/* ---------- Payment ---------- */

const METHODS = ["UPI", "Card", "Net banking"];

/** Either a parent or the individual can pay, when registering or renewing. */
export function PaymentForm({ renewFrom, plan: lastPlan = "3m", onPaid }: { renewFrom?: string; plan?: PlanId; onPaid: (go: (url: string) => void) => void }) {
  const ready = useReady();
  const { run, go, pending, error } = useRun();
  const [planId, setPlanId] = useState<PlanId>(lastPlan);
  const plan = getPlan(planId);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const method = String(new FormData(e.currentTarget).get("method"));
    run(() => pay(planId, method, !!renewFrom), () => onPaid(go), true);
  };
  const endsOn = () => {
    const now = new Date();
    const from = renewFrom && new Date(renewFrom) > now ? new Date(renewFrom) : now;
    return formatDate(addMonths(from, plan.months).toISOString());
  };
  return (
    <form onSubmit={submit} className="space-y-6">
      <fieldset>
        <legend className="mb-1.5 text-[14px] font-semibold text-[#181716]">Plan</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {PLANS.map((p) => (
            <label key={p.id} className={`${choiceClass} flex items-center justify-between gap-3 p-5 sm:flex-col sm:items-start sm:gap-5`}>
              <span className="flex items-center gap-3 text-[16px] font-bold text-[#181716]">
                <input type="radio" name="plan" value={p.id} checked={planId === p.id} onChange={() => setPlanId(p.id)} className={radioClass} />
                {p.months} months
              </span>
              <span className="text-right sm:text-left">
                <span className="block text-[24px] font-bold leading-[1.1] tracking-[-0.02em] text-[#181716] sm:text-[28px]">{formatRupees(p.price)}</span>
                <span className="mt-1 block text-[14px] text-[#6a655e]">{formatRupees(Math.round(p.price / p.months))} a month</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
          <legend className="mb-1.5 text-[14px] font-semibold text-[#181716]">Pay with</legend>
          <div className="flex flex-wrap gap-3">
            {METHODS.map((m, i) => (
              <label key={m} className={`${choiceClass} flex items-center gap-2.5 px-4 py-3 text-[15px] font-semibold text-[#181716]`}>
                <input type="radio" name="method" value={m} defaultChecked={i === 0} className={radioClass} />{m}
              </label>
            ))}
          </div>
      </fieldset>
      {ready && <p className="text-[16px]">Your membership will run until <strong>{endsOn()}</strong>.</p>}
      <FormError>{error}</FormError>
      <Button type="submit" disabled={pending}>{pending ? "Please wait…" : `Pay ${formatRupees(plan.price)}`}</Button>
      <p className="text-[14px] text-[#6a655e]">This is a preview, so no money is taken. The prices are placeholders.</p>
    </form>
  );
}

export function PaymentStep({ kind }: { kind: Kind }) {
  const { notify } = usePreviewToast();
  return (
    <StepPage
      steps={stepsAt(STEPS[kind], 2)}
      title="Choose your membership"
      intro={kind === "parent" ? "This covers your son or daughter too, so they will not be asked to pay." : "This covers you and any parents you add."}
    >
      <PaymentForm onPaid={(go) => { notify("Payment complete"); go(`/matrimony/register/${kind}/details`); }} />
    </StepPage>
  );
}

/* ---------- Basic details ---------- */

/** The long form is split into short groups. */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-[#ece8e1] pt-7 first:border-0 first:pt-0">
      <legend className="float-left mb-5 w-full text-[18px] font-bold text-[#181716]">{title}</legend>
      <div className="clear-both grid gap-5 sm:grid-cols-2 [&>:has(textarea)]:sm:col-span-2">{children}</div>
    </fieldset>
  );
}

export function DetailsForm({ mode, details: d, submitLabel, onSaved }: { mode: Kind | "edit"; details: Details; submitLabel: string; onSaved: (go: (url: string) => void, recheck: boolean) => void }) {
  const { run, go, pending, error } = useRun();
  const byParent = mode === "parent";
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(() => saveDetails(form), ({ recheck }) => onSaved(go, recheck), true);
  };
  const pick = "Select…";
  return (
    // The key refills the fields when the saved details change.
    <form key={JSON.stringify(d)} onSubmit={submit} className="space-y-8">
      <Group title={byParent ? "About them" : "About you"}>
      <div className="sm:col-span-2">
        <Select label={byParent ? "This profile is for my" : "I am a"} name="gender" defaultValue={d.gender} options={byParent ? [{ value: "woman", label: "Daughter" }, { value: "man", label: "Son" }] : [{ value: "woman", label: "Woman" }, { value: "man", label: "Man" }]} />
      </div>
      <Input label={byParent ? "Their first name" : "First name"} name="firstName" defaultValue={d.firstName} autoComplete="off" maxLength={60} required />
      <Input label={byParent ? "Their last name" : "Last name"} name="lastName" defaultValue={d.lastName} autoComplete="off" maxLength={60} required />
      <Input label="Date of birth" name="dob" type="date" max={adultDobLimit()} defaultValue={d.dob} required hint="Must be 18 or older" />
      <Select label="Height" name="heightCm" defaultValue={d.heightCm} options={HEIGHTS.map((h) => ({ value: h, label: formatHeight(h) }))} />
      </Group>
      <Group title="Church">
      <Select label="Denomination" name="denomination" defaultValue={d.denomination} placeholder={pick} options={DENOMINATIONS} required />
      <Input label="Home church or parish" name="church" defaultValue={d.church} maxLength={120} required />
      </Group>
      <Group title="Home">
      <Input label="City or town" name="city" defaultValue={d.city} maxLength={80} required />
      <Select label="State" name="state" defaultValue={d.state} placeholder={pick} options={STATES} required />
      <Select label="Mother tongue" name="motherTongue" defaultValue={d.motherTongue} placeholder={pick} options={LANGUAGES} required />
      </Group>
      <Group title="Education and work">
      <Select label="Highest education" name="education" defaultValue={d.education} placeholder={pick} options={EDUCATION} required />
      <Input label="Profession" name="profession" defaultValue={d.profession} maxLength={100} required />
      {!byParent && <Input label="Works at (optional)" name="employer" defaultValue={d.employer} maxLength={120} />}
      </Group>
      <Group title={byParent ? "In your words" : "In your own words"}>
      <Textarea label={byParent ? "A few lines about them (optional)" : "A few lines about you (optional)"} name="about" defaultValue={d.about} maxLength={600} />
      {!byParent && <>
        <Textarea label="About your family (optional)" name="family" rows={3} defaultValue={d.family} maxLength={400} />
        <Input label="Interests (optional)" name="interests" defaultValue={d.interests} maxLength={200} hint="Separate them with commas, for example: choir, cooking, travel" />
      </>}
      </Group>
      <FormError>{error}</FormError>
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}

export function DetailsStep({ kind, details }: { kind: Kind; details: Details }) {
  const parent = kind === "parent";
  return (
    <StepPage
      steps={stepsAt(STEPS[kind], 3)}
      title={parent ? "Your son’s or daughter’s details" : "Your details"}
      intro={parent ? "Only the basics. They will check everything themselves." : "This is what other members will see on your profile."}
    >
      <DetailsForm mode={kind} details={details} submitLabel={parent ? "Save and Create the Link" : "Save and Continue"} onSaved={(go) => go(parent ? "/matrimony/register/parent/invite" : "/matrimony/register/individual/parents")} />
    </StepPage>
  );
}

/* ---------- Invitation from parent to son or daughter ---------- */

export interface ChildInviteProps {
  name: string;
  code: string;
}

/** The unique link a parent shares. */
export function ChildInvite({ name, code }: ChildInviteProps) {
  const origin = useOrigin();
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const url = `${origin}/matrimony/invite/${code}`;
  const text = `Hi ${name}, I have started your matrimony profile. Please open this link to create your login and take the two tests: ${url}`;
  return (
    <div className="space-y-4">
      <CopyLink url={url} label={`Invitation link for ${name}`} />
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <a className={linkClass} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        <a className={linkClass} href={`mailto:?subject=${encodeURIComponent("Your matrimony profile")}&body=${encodeURIComponent(text)}`}>Send by email</a>
        <button type="button" className={linkClass} disabled={pending} onClick={() => run(renewInvite, () => notify("New link created", "The old link no longer works."))}>Create a new link</button>
      </div>
      <p className="text-[14px] text-[#6a655e]">The link is only for {name}. It stops working once they have created their login.</p>
    </div>
  );
}

export function InviteStep({ name, code }: ChildInviteProps) {
  const steps = [
    ["Create a login", "With their own email address and password."],
    ["Take the personality test", `${PERSONALITY_QUESTIONS.length} questions.`],
    ["Take the compatibility test", `${COMPATIBILITY_QUESTIONS.length} questions about the life they want.`],
  ];
  return (
    <StepPage
      steps={stepsAt(STEPS.parent, 4)}
      title={`Now it is ${name}’s turn`}
      intro={`Your part is done. The remaining steps must be completed by ${name}, because matches come from their own answers.`}
    >
      <h2 className={`${h2Class} mb-5`}>Share this link with {name}</h2>
      <ChildInvite name={name} code={code} />
      <h2 className={`${h2Class} mb-5 mt-8 border-t border-[#ece8e1] pt-8`}>What {name} will do</h2>
      <ol className="m-0 list-none space-y-5 p-0">
        {steps.map(([title, text], i) => (
          <li key={title} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4f0e8] text-[15px] font-bold text-[#7d1422]">{i + 1}</span>
            <p className="text-[15.5px]"><strong className="block text-[16.5px] text-[#181716]">{title}</strong>{text}</p>
          </li>
        ))}
      </ol>
      <p className="mb-6 mt-8 text-[15.5px]">You can view matches, search and shortlist as soon as both tests are finished.</p>
      <ActionLink href="/matrimony/parent">Go to My Overview</ActionLink>
    </StepPage>
  );
}

export function ChildActivation({ code, firstName, parentName, facts }: { code: string; firstName: string; parentName: string; facts: [string, string][] }) {
  const { run, leave, pending, error } = useRun();
  const [mismatch, setMismatch] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!sameTwice(form)) return setMismatch(true);
    run(() => acceptChildInvite(code, form), ({ next }) => leave(next), true);
  };
  return (
    <StepPage
      title={`${firstName}, your profile is ready for you`}
      intro={`${parentName} started it and the membership is paid. Create your own login to continue.`}
      note="Your parents can see your matches and shortlist profiles. They cannot see your test answers, requests or chats."
    >
      <h2 className={`${h2Class} mb-5`}>Added for you</h2>
      <Facts items={facts} />
      <p className="mt-4 text-[14px] text-[#6a655e]">You can correct any of this in your profile.</p>
      <h2 className={`${h2Class} mb-5 mt-8 border-t border-[#ece8e1] pt-8`}>Your login</h2>
      <form onSubmit={submit} className="space-y-5">
        <Input label="Your email" name="email" type="email" autoComplete="email" maxLength={190} required hint="Use your own email, not a parent’s." />
        <PasswordFields mismatch={mismatch} onEdit={() => setMismatch(false)} />
        <FormError>{error}</FormError>
        <Button type="submit" disabled={pending}>{pending ? "Please wait…" : "Create Login and Start the Tests"}</Button>
      </form>
    </StepPage>
  );
}

/* ---------- Adding parents ---------- */

export function ParentRules() {
  return (
    <Notice>
      <p className="mb-1.5"><strong>Parents can</strong> view your matches, search, use filters and shortlist profiles.</p>
      <p><strong>Parents cannot</strong> take your tests, send requests, or see your requests, chats or answers.</p>
    </Notice>
  );
}

export function ParentRow({ parent, onRemove }: { parent: ParentAccess; onRemove?: () => void }) {
  const origin = useOrigin();
  return (
    <div className={panelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 break-words"><strong className="block text-[18px] text-[#181716]">{parent.name}</strong>{parent.relation}, {parent.email}</p>
        <p className="flex items-center gap-5">
          <span className="text-[14px] font-semibold text-[#6a655e]">{parent.joined ? "Has access" : "Invited"}</span>
          {onRemove && <button type="button" className={linkClass} onClick={onRemove}>Remove<span className="sr-only"> {parent.name}</span></button>}
        </p>
      </div>
      {parent.inviteCode && (
        <div className="mt-4">
          <p className="mb-2">Send this link to {parent.name} so they can create their own login.</p>
          <CopyLink url={`${origin}/matrimony/invite/parent/${parent.inviteCode}`} label={`Invitation link for ${parent.name}`} />
        </div>
      )}
    </div>
  );
}

export function AddParentForm() {
  const { notify } = usePreviewToast();
  const { run, pending, error } = useRun();
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    run(() => inviteParent(data), () => { notify("Invitation created"); form.reset(); }, true);
  };
  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><Select label="Add my" name="relation" options={RELATIONS} /></div>
      <Input label="Their name" name="name" autoComplete="off" maxLength={120} required />
      <Input label="Their email" name="email" type="email" autoComplete="off" maxLength={190} required />
      <FormEnd error={error}><Button type="submit" outline disabled={pending}>{pending ? "Please wait…" : "Create Invitation"}</Button></FormEnd>
    </form>
  );
}

export function AddParentsStep({ parents }: { parents: ParentAccess[] }) {
  return (
    <StepPage steps={stepsAt(STEPS.individual, 4)} title="Add your parents?" intro="They get their own login and can help with the search. You can also do this later.">
      <div className="space-y-6">
        <ParentRules />
        {parents.map((p) => <ParentRow key={p.id} parent={p} />)}
        <AddParentForm />
        <div className="border-t border-[#ece8e1] pt-6"><ActionLink href="/matrimony/tests">{parents.length ? "Continue to the Tests" : "Skip and Go to the Tests"}</ActionLink></div>
      </div>
    </StepPage>
  );
}

export function ParentActivation({ code, parentName, email, firstName }: { code: string; parentName: string; email: string; firstName: string }) {
  const { run, leave, pending, error } = useRun();
  const [mismatch, setMismatch] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!sameTwice(form)) return setMismatch(true);
    run(() => acceptParentInvite(code, form), ({ next }) => leave(next), true);
  };
  return (
    <StepPage
      title={`${firstName} would like your help`}
      intro={`${parentName}, you can view ${firstName}’s matches, use filters and shortlist the profiles you like.`}
      note={`Tests, connection requests and chats are private to ${firstName}. The membership is already paid.`}
    >
      <h2 className={`${h2Class} mb-5`}>Create your login</h2>
      <form onSubmit={submit} className="space-y-5">
        <Input label="Email" name="email" type="email" value={email} readOnly hint="You will use this to log in." />
        <Input label="Mobile number" name="phone" type="tel" autoComplete="tel" maxLength={30} required />
        <PasswordFields mismatch={mismatch} onEdit={() => setMismatch(false)} />
        <FormError>{error}</FormError>
        <Button type="submit" disabled={pending}>{pending ? "Please wait…" : "Create My Parent Login"}</Button>
      </form>
    </StepPage>
  );
}
