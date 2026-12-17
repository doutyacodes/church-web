import React from "react";
import Link from "next/link";

type Tone = "onDark" | "onLight";

/** Pill CTA matching life.church (solid or outlined, on dark or light backgrounds) */
export function PillLink({
  href,
  children,
  tone = "onDark",
  outline = false,
  icon,
  trailing,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  outline?: boolean;
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full text-[16px] font-semibold leading-[1.2] min-h-[44px] px-8 py-[10px] w-full sm:w-auto transition-[background-color,color,transform] duration-200 active:scale-[0.99]";
  let cls: string;
  if (tone === "onDark") {
    cls = outline
      ? "border border-white text-white hover:bg-white/10"
      : "bg-white text-black hover:bg-[#ececec]";
  } else {
    cls = outline
      ? "border border-[#404041] text-[#191a18] hover:bg-black/5"
      : "bg-black text-white hover:bg-[#2d2d2e]";
  }
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {trailing}
    </>
  );
  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${cls} ${className}`}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${cls} ${className}`}>
      {content}
    </Link>
  );
}
