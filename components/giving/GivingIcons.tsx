import React from "react";

interface IconProps {
  className?: string;
  /** stroke colour; defaults to the giving teal */
  color?: string;
  strokeWidth?: number;
}

function Base({
  className = "w-16 h-16",
  color = "#09c1a1",
  strokeWidth = 2.2,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

/** Hand holding a heart (Tithing) */
export function HeartHandIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M24 17c-3-3.6-8-1.6-8 2.2 0 3 4.6 5.6 8 8 3.4-2.4 8-5 8-8 0-3.8-5-5.8-8-2.2Z" />
      <path d="M4 33h7l6 3h12c2 0 3 2 1 3l-9 3-14-3H4" />
      <path d="M11 33v10" />
      <path d="M29 36l10-5c2-1 4 1 2 3l-12 8" />
    </Base>
  );
}

/** Small hand + coin used inside buttons */
export function GiveHandIcon({ className = "w-5 h-5", color = "currentColor" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="15" cy="7" r="3.5" />
      <path d="M2 15h3.5l3 1.5h5c1 0 1.6 1.2.6 1.8L11 19.5 6 18.5H2" />
      <path d="M13.5 16l5-2.6c1-.5 2 .6 1.2 1.5L14 20" />
    </svg>
  );
}

export function LocationPinIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M24 42s-12-10.6-12-20a12 12 0 1 1 24 0c0 9.4-12 20-12 20Z" />
      <circle cx="24" cy="22" r="4.5" />
    </Base>
  );
}

export function GlobeHeartIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="24" cy="24" r="17" />
      <path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17M24 7c-5 5-7 11-7 17s2 12 7 17" />
    </Base>
  );
}

export function NextGenIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="16" cy="17" r="5" />
      <circle cx="33" cy="20" r="4" />
      <path d="M6 40c0-6 4.5-10 10-10s10 4 10 10" />
      <path d="M28 33c1.4-1.6 3.2-2.4 5.2-2.4 4.4 0 7.8 3.2 7.8 8.4" />
    </Base>
  );
}

export function BibleIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8 8h26a4 4 0 0 1 4 4v28H12a4 4 0 0 1-4-4V8Z" />
      <path d="M8 36a4 4 0 0 1 4-4h26" />
      <path d="M22 14v10M17 18h10" />
    </Base>
  );
}

export function ToolsIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="6" y="16" width="36" height="24" rx="3" />
      <path d="M17 16v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" />
      <path d="M6 27h36M21 27v4h6v-4" />
    </Base>
  );
}

export function CardsIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="5" y="11" width="38" height="26" rx="4" />
      <path d="M5 19h38" />
      <path d="M11 30h8" />
    </Base>
  );
}

export function RepeatIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M8 22v-2a8 8 0 0 1 8-8h22" />
      <path d="m32 6 6 6-6 6" />
      <path d="M40 26v2a8 8 0 0 1-8 8H10" />
      <path d="m16 42-6-6 6-6" />
    </Base>
  );
}

export function ShieldLockIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M24 6 8 12v11c0 9 6.4 15.6 16 19 9.6-3.4 16-10 16-19V12L24 6Z" />
      <rect x="18" y="21" width="12" height="9" rx="2" />
      <path d="M20.5 21v-3a3.5 3.5 0 0 1 7 0v3" />
    </Base>
  );
}

export function GiftIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="7" y="19" width="34" height="8" rx="2" />
      <path d="M10 27v14h28V27M24 19v22" />
      <path d="M24 19c-4-1-9-3-9-7a4 4 0 0 1 7-2.5L24 13M24 19c4-1 9-3 9-7a4 4 0 0 0-7-2.5L24 13" />
    </Base>
  );
}

export function ManageIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="6" y="9" width="36" height="32" rx="4" />
      <path d="M6 18h36M15 5v8M33 5v8" />
      <path d="m17 29 5 5 9-10" />
    </Base>
  );
}

export function ChurchIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M24 4v8M20 8h8" />
      <path d="M24 12 12 22v20h24V22L24 12Z" />
      <path d="M20 42V31a4 4 0 0 1 8 0v11" />
      <path d="M4 42h40" />
    </Base>
  );
}

export function StocksIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6 6v36h36" />
      <path d="m12 32 8-9 7 6 13-15" />
      <path d="M32 14h8v8" />
    </Base>
  );
}

export function BankIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 18 24 7l20 11H4Z" />
      <path d="M9 22v14M19 22v14M29 22v14M39 22v14" />
      <path d="M5 41h38" />
    </Base>
  );
}

export function CryptoIcon(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="24" cy="24" r="18" />
      <path d="M19 15h8a4 4 0 0 1 0 8h-8h9a4 4 0 0 1 0 8h-9V15Z" />
      <path d="M22 11v4M26 11v4M22 31v4M26 31v4" />
    </Base>
  );
}

export function MailIcon(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="5" y="10" width="38" height="28" rx="4" />
      <path d="m6 14 18 13 18-13" />
    </Base>
  );
}

export function ShieldCheckIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M24 6 8 12v11c0 9 6.4 15.6 16 19 9.6-3.4 16-10 16-19V12L24 6Z" />
      <path d="m17 24 5 5 9-10" />
    </Base>
  );
}

export function DocumentIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 5h16l10 10v26a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path d="M28 5v10h10M16 25h16M16 32h16" />
    </Base>
  );
}

export function DownloadIcon({ className = "w-5 h-5", color = "currentColor" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function ChevronIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
