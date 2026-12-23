"use client";

import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePreviewToast } from "../PreviewToastContext";
import type { Result } from "@/lib/matrimony/types";

/*
 * The parts every matrimony page is built from. Same look as the home page:
 * crimson #7d1422 (dark #5b0d17), charcoal #181716, ivory #f8f6f2 and gold #ebd4a6.
 */

export const inputClass =
  "min-h-[50px] w-full rounded-md border border-[#d8d0c3] bg-white px-4 py-3 text-[16px] text-[#181716] transition-shadow placeholder:text-[#767067] focus:border-[#7d1422] focus:shadow-[0_0_0_3px_rgba(125,20,34,0.16)] focus:outline-none [&[readonly]]:bg-[#f8f6f2]";
/** With an arrow in our own colour. */
const selectClass = `${inputClass} appearance-none bg-[position:right_14px_center] bg-no-repeat pr-10`;
const ARROW = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%237d1422' stroke-width='1.8'%3E%3Cpath d='m1.5 1.5 4.5 4.5 4.5-4.5'/%3E%3C/svg%3E")` };
export const h1Class = "text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#181716] sm:text-[38px]";
export const h2Class = "text-[20px] font-bold leading-[1.25] tracking-[-0.01em] text-[#181716] sm:text-[22px]";
export const linkClass = "cursor-pointer text-[15px] font-bold text-[#7d1422] underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-40";
export const panelClass = "rounded-xl border border-[#e3dcd0] bg-white p-5 sm:p-7";
export const emptyClass = "rounded-xl bg-[#f1ece3] px-6 py-5 text-[16px] leading-[1.6]";
export const chipClass = "inline-flex items-center rounded bg-[#f4f0e8] px-2.5 py-1 text-[13px] font-semibold leading-[1.3] text-[#4a4744]";
export const choiceClass =
  "cursor-pointer rounded-lg border border-[#d8d0c3] bg-white transition-colors hover:border-[#7d1422] has-checked:border-[#7d1422] has-checked:bg-[#fbf4f1] has-focus-visible:shadow-[0_0_0_3px_rgba(125,20,34,0.16)]";
export const radioClass = "h-[18px] w-[18px] shrink-0 accent-[#7d1422]";

/** Also used for links that look like buttons. */
export const buttonClass = (outline = false) =>
  `inline-flex min-h-[48px] w-full items-center justify-center rounded-md px-6 py-3 text-center text-[15px] font-bold transition-colors sm:w-auto cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
    outline ? "border border-[#d8d0c3] bg-white text-[#181716] hover:border-[#7d1422] hover:text-[#7d1422]" : "bg-[#7d1422] text-white hover:bg-[#5b0d17]"
  }`;

export function Button({ outline = false, className = "", type = "button", ...props }: React.ComponentProps<"button"> & { outline?: boolean }) {
  return <button type={type} className={`${buttonClass(outline)} ${className}`} {...props} />;
}

export function ActionLink({ href, outline, className = "", children }: { href: string; outline?: boolean; className?: string; children: React.ReactNode }) {
  return <Link href={href} className={`${buttonClass(outline)} ${className}`}>{children}</Link>;
}

const never = () => () => {};
/** False on the server and while the page starts, true afterwards. */
export const useReady = () => useSyncExternalStore(never, () => true, () => false);
/** The address of this website, for links people share. Empty while the page starts. */
export const useOrigin = () => useSyncExternalStore(never, () => window.location.origin, () => "");

/** Waits for a pause before running, so typing does not send a request for every letter. */
export function useLater() {
  const timer = useRef<number | undefined>(undefined);
  return useCallback((work: () => void, wait: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(work, wait);
  }, []);
}

/**
 * Runs something on the server, shows what went wrong, and reports whether it
 * is still working. Use `inForm` to show the problem in the form itself.
 */
export function useRun() {
  const router = useRouter();
  const { notify } = usePreviewToast();
  const [working, startTransition] = useTransition();
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState("");

  function run<T>(work: () => Promise<Result<T>>, done?: (result: T) => void, inForm = false) {
    setError("");
    startTransition(async () => {
      let result: Result<T>;
      try {
        result = await work();
      } catch {
        result = { ok: false, error: "We could not reach the server. Please check your connection and try again." };
      }
      if (result.ok) done?.(result);
      else if (inForm) setError(result.error);
      else notify("That did not work", result.error);
    });
  }

  return {
    run,
    error,
    pending: working || leaving,
    /** Goes to the next page and stays busy until it has loaded. */
    go: (url: string) => startTransition(() => router.push(url)),
    /** Loads the page afresh. Used when someone logs in or out, so nothing of the last person stays behind. */
    leave: (url: string) => {
      setLeaving(true);
      window.location.assign(url);
    },
  };
}

export function FormError({ children }: { children: string }) {
  return children ? <div role="alert"><Notice warn>{children}</Notice></div> : null;
}

/** The time in the reader's own time zone. */
export function When({ at }: { at: string }) {
  const ready = useReady();
  return <time dateTime={at}>{ready ? describeTime(at) : "\u00a0"}</time>;
}

function describeTime(at: string) {
  const date = new Date(at);
  const time = date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  if (date >= midnight) return `Today, ${time}`;
  if (date.getTime() >= midnight.getTime() - 864e5) return `Yesterday, ${time}`;
  return `${date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, ${time}`;
}

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
}

function Field({ id, label, hint, error, children }: FieldProps & { id: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 text-left">
      <label htmlFor={id} className="block text-[14px] font-semibold text-[#181716] mb-1.5">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} className={`mt-1.5 text-[14px] ${error ? "font-semibold text-[#c22b00]" : "text-[#6a655e]"}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

const noteProps = (id: string, hint?: string, error?: string) => ({
  "aria-describedby": hint || error ? `${id}-note` : undefined,
  "aria-invalid": error ? true : undefined,
});

export function Input({ label, hint, error, ...props }: FieldProps & React.ComponentProps<"input">) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  const secret = props.type === "password";
  const [shown, setShown] = useState(false);
  useLayoutEffect(() => {
    const input = ref.current;
    // Do not keep a typed password on a page that is only hidden.
    return () => {
      if (secret && input) input.value = "";
    };
  }, [secret]);
  const input = <input ref={ref} id={id} className={`${inputClass} ${secret ? "pr-[72px]" : ""}`} {...noteProps(id, hint, error)} {...props} type={secret && shown ? "text" : props.type} />;
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {secret ? (
        <div className="relative">
          {input}
          <button type="button" aria-pressed={shown} aria-label={`Show ${label.toLowerCase()}`} onClick={() => setShown(!shown)} className="absolute inset-y-0 right-0 cursor-pointer px-4 text-[14px] font-semibold text-[#7d1422] hover:underline">
            {shown ? "Hide" : "Show"}
          </button>
        </div>
      ) : input}
    </Field>
  );
}

export function Textarea({ label, hint, error, ...props }: FieldProps & React.ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <textarea id={id} rows={5} className={inputClass} {...noteProps(id, hint, error)} {...props} />
    </Field>
  );
}

export type Option = string | { value: string | number; label: string };

export function Select({
  label, hint, error, options, placeholder, ...props
}: FieldProps & React.ComponentProps<"select"> & { options: Option[]; placeholder?: string }) {
  const id = useId();
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <select id={id} className={selectClass} style={ARROW} {...noteProps(id, hint, error)} {...props}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const option = typeof o === "string" ? { value: o, label: o } : o;
          return <option key={option.value} value={option.value}>{option.label}</option>;
        })}
      </select>
    </Field>
  );
}

export const MIN_PASSWORD = 8;

export function PasswordFields({ mismatch, onEdit }: { mismatch: boolean; onEdit: () => void }) {
  return (
    <>
      <Input label="Password" name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required hint={`At least ${MIN_PASSWORD} characters`} onInput={onEdit} />
      <Input label="Repeat password" name="repeat" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required error={mismatch ? "The passwords do not match" : undefined} onInput={onEdit} />
    </>
  );
}

export function PageSection({ title, intro, action, children }: { title: string; intro?: React.ReactNode; action?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="min-h-[60vh] bg-[#f8f6f2] pb-14 pt-8 sm:pb-20 sm:pt-12">
      <div className="jsc-container">
        <div className="mb-7 flex flex-col justify-between gap-5 sm:mb-8 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <h1 className={h1Class}>{title}</h1>
            {intro && <div className="mt-2.5 text-[16px] leading-[1.6] text-[#55524d]">{intro}</div>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Used when there is nothing to show, or no access. */
export function Message({ title, children, action, page = false }: { title: string; children: React.ReactNode; action?: React.ReactNode; page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  const box = (
    <div className={`${panelClass} mx-auto max-w-[680px] !px-6 !py-10 text-center sm:!px-12 sm:!py-14`}>
      <Heading className={page ? "text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-[#181716] sm:text-[34px]" : h2Class}>{title}</Heading>
      <div className="mt-3 text-[16px] leading-[1.6]">{children}</div>
      {action && <div className="mt-7 flex justify-center">{action}</div>}
    </div>
  );
  return page ? <section className="bg-[#f4f0e8] py-10 sm:py-20"><div className="jsc-container">{box}</div></section> : box;
}

export function Notice({ warn = false, children }: { warn?: boolean; children: React.ReactNode }) {
  return <div className={`rounded-lg px-5 py-4 text-left text-[15.5px] leading-[1.6] ${warn ? "bg-[#fbeee4] text-[#5f3512]" : "bg-[#f4f0e8]"}`}>{children}</div>;
}

export function VerifiedLabel({ verified }: { verified: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-[13px] font-semibold leading-[1.3] ${verified ? "bg-[#e8f1ea] text-[#255c39]" : "bg-[#fbeee4] text-[#8a4310]"}`}>
      {verified && <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current stroke-2"><path d="M2 6.5 4.8 9 10 3.2" /></svg>}
      {verified ? "Verified" : "Unverified"}
    </span>
  );
}

/** The main photo, or the person's initials until there is one. */
export function Avatar({ name, src, className = "h-[72px] w-[72px] rounded-full text-[22px]" }: { name: string; src: string | null; className?: string }) {
  const [missing, setMissing] = useState<string | null>(null);
  if (src && src !== missing) {
    return (
      // Photos are resized when they are uploaded, so next/image has nothing to add.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src} alt="" className={`shrink-0 bg-[#ece5d8] object-cover ${className}`} onError={() => setMissing(src)}
        // A photo can also fail before the page is ready to notice.
        ref={(img) => { if (img?.complete && !img.naturalWidth) setMissing(src); }}
      />
    );
  }
  const letters = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return <span aria-hidden="true" className={`flex shrink-0 items-center justify-center bg-[#ece5d8] font-bold text-[#7d1422] ${className}`}>{letters}</span>;
}

export function Bar({ value, label, onDark = false, className = "" }: { value: number; label: string; onDark?: boolean; className?: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className={`h-1.5 overflow-hidden rounded-full ${onDark ? "bg-white/20" : "bg-[#ece5d8]"} ${className}`}>
      <div className={`h-full rounded-full transition-[width] duration-300 ${onDark ? "bg-[#ebd4a6]" : "bg-[#7d1422]"}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export function Facts({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-[14px] text-[#6a655e]">{label}</dt>
          <dd className="m-0 break-words text-[16px] font-semibold text-[#181716]">{value || "Not added"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CopyLink({ url, label }: { url: string; label: string }) {
  const { notify } = usePreviewToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      notify("Link copied");
    } catch {
      notify("Select the link and copy it");
    }
  };
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input readOnly value={url} aria-label={label} onFocus={(e) => e.target.select()} className={`${inputClass} min-w-0 flex-1`} />
      <Button onClick={copy} className="shrink-0">Copy Link</Button>
    </div>
  );
}

export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose} className="m-auto w-[calc(100%-32px)] max-w-[560px] rounded-xl bg-white p-6 text-[#4a4744] shadow-[0_24px_60px_rgba(24,23,22,0.35)] backdrop:bg-[#121110]/65 sm:p-8">
      <h2 id={id} className={`${h2Class} mb-3`}>{title}</h2>
      {open && children}
    </dialog>
  );
}
