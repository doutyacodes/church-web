import React from "react";

export interface IconProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
}

function Base({
  className = "w-16 h-16",
  color = "currentColor",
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

export const MusicIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M18 34V10l22-4v24" />
    <circle cx="12" cy="35" r="6" />
    <circle cx="34" cy="31" r="6" />
    <path d="M18 18l22-4" />
  </Base>
);

export const HeadphonesIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 30v-6a17 17 0 0 1 34 0v6" />
    <rect x="5" y="29" width="8" height="12" rx="3" />
    <rect x="35" y="29" width="8" height="12" rx="3" />
  </Base>
);

export const MixerIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M10 6v36M24 6v36M38 6v36" />
    <rect x="6" y="14" width="8" height="6" rx="1.5" />
    <rect x="20" y="28" width="8" height="6" rx="1.5" />
    <rect x="34" y="10" width="8" height="6" rx="1.5" />
  </Base>
);

export const BriefcaseIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="14" width="38" height="26" rx="3" />
    <path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 26h38M21 26v4h6v-4" />
  </Base>
);

export const DownloadBoxIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 6v24M14 22l10 10 10-10" />
    <path d="M7 34v6a2 2 0 0 0 2 2h30a2 2 0 0 0 2-2v-6" />
  </Base>
);

export const ShirtIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m17 6-11 6 4 8 5-2v22h18V18l5 2 4-8-11-6c-1 3-4 5-7 5s-6-2-7-5Z" />
  </Base>
);

export const MicIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="17" y="5" width="14" height="23" rx="7" />
    <path d="M10 22a14 14 0 0 0 28 0M24 36v7M17 43h14" />
  </Base>
);

export const PlayCircleIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="24" cy="24" r="18" />
    <path d="m20 16 12 8-12 8V16Z" />
  </Base>
);

export const ChatIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 10h34a2 2 0 0 1 2 2v21a2 2 0 0 1-2 2H22l-9 7v-7H7a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z" />
    <path d="M13 19h22M13 26h14" />
  </Base>
);

export const PhoneIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="13" y="4" width="22" height="40" rx="4" />
    <path d="M21 38h6" />
  </Base>
);

export const HeartIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24Z" />
  </Base>
);

export const PeopleIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="17" cy="16" r="6" />
    <circle cx="34" cy="19" r="5" />
    <path d="M5 40c0-7 5-12 12-12s12 5 12 12" />
    <path d="M30 30c1.6-1 3.4-1.6 5.4-1.6 4.6 0 7.6 3.6 7.6 8.6" />
  </Base>
);

export const HomeHeartIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 23 24 6l19 17" />
    <path d="M10 20v22h28V20" />
    <path d="M24 36s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 31 27c0 4.6-7 9-7 9Z" />
  </Base>
);

export const CalendarIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="6" y="9" width="36" height="32" rx="4" />
    <path d="M6 18h36M15 5v8M33 5v8" />
    <path d="M14 26h4M22 26h4M30 26h4M14 33h4M22 33h4" />
  </Base>
);

export const ClockIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="24" cy="24" r="18" />
    <path d="M24 13v11l7 5" />
  </Base>
);

export const PrayHandsIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 8c-5 5-8 11-8 18v12l8 4 8-4V26c0-7-3-13-8-18Z" />
    <path d="M24 8v34" />
  </Base>
);

export const CrossIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 5h8v14h14v8H28v16h-8V27H6v-8h14V5Z" />
  </Base>
);

export const GlobeIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="24" cy="24" r="18" />
    <path d="M6 24h36M24 6c5 5 7 12 7 18s-2 13-7 18M24 6c-5 5-7 12-7 18s2 13 7 18" />
  </Base>
);

export const PinIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 43s-13-11-13-21a13 13 0 1 1 26 0c0 10-13 21-13 21Z" />
    <circle cx="24" cy="22" r="5" />
  </Base>
);

export const StarIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m24 6 5.4 11 12.1 1.7-8.8 8.5 2.1 12L24 33.5 13.2 39.2l2.1-12-8.8-8.5L18.6 17 24 6Z" />
  </Base>
);

export const BookOpenIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 12c-4-3-10-4-18-4v28c8 0 14 1 18 4 4-3 10-4 18-4V8c-8 0-14 1-18 4Z" />
    <path d="M24 12v28" />
  </Base>
);

export const BabyIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="24" cy="22" r="14" />
    <path d="M18 22h.01M30 22h.01M19 28c2.6 2.4 7.4 2.4 10 0" />
    <path d="M24 8c0-3 2-4 4-4" />
  </Base>
);

export const BackpackIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M15 12a9 9 0 0 1 18 0" />
    <rect x="9" y="12" width="30" height="31" rx="7" />
    <path d="M17 28h14v9H17zM17 28v-5h14v5" />
  </Base>
);

export const CampfireIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 5c2 7 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-8 1 3 3 4 3 4 0-5-1-8 2-13Z" />
    <path d="M8 42l32-6M8 36l32 6" />
  </Base>
);

export const HandshakeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m4 20 9-8 9 4 9-4 13 10-7 7-6-3-6 6c-2 2-5 2-7 0l-3-3" />
    <path d="m4 20 8 8" />
    <path d="m44 22 -4 -3" />
  </Base>
);

export const LaptopIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="9" width="30" height="21" rx="2.5" />
    <path d="M4 38h40l-3-8H7l-3 8Z" />
  </Base>
);

export const CodeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m16 14-10 10 10 10M32 14l10 10-10 10M27 9l-6 30" />
  </Base>
);

export const PaletteIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 5C13 5 5 13 5 24s8 19 19 19c3 0 4-2 4-4s-1-3-1-5 2-4 5-4h5c4 0 7-3 7-7C44 12 35 5 24 5Z" />
    <circle cx="15" cy="22" r="2" />
    <circle cx="22" cy="14" r="2" />
    <circle cx="32" cy="15" r="2" />
  </Base>
);

export const MegaphoneIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 20v8a2 2 0 0 0 2 2h6l16 9V9l-16 9H8a2 2 0 0 0-2 2Z" />
    <path d="M38 18a8 8 0 0 1 0 12M16 30l3 10h5l-2-9" />
  </Base>
);

export const QuestionIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="24" cy="24" r="18" />
    <path d="M18 19a6 6 0 1 1 9 5c-2 1-3 2-3 4M24 34h.01" />
  </Base>
);

export const CarIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 28 11 17a4 4 0 0 1 4-3h18a4 4 0 0 1 4 3l4 11" />
    <rect x="5" y="28" width="38" height="10" rx="3" />
    <circle cx="14" cy="38" r="3" />
    <circle cx="34" cy="38" r="3" />
  </Base>
);

export const CoffeeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 16h26v12a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 28V16Z" />
    <path d="M34 20h3a5 5 0 0 1 0 10h-3M15 6c0 3 3 3 3 6M23 6c0 3 3 3 3 6" />
  </Base>
);

export const SearchIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="21" cy="21" r="13" />
    <path d="m31 31 11 11" />
  </Base>
);

export const UserPlusIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="19" cy="16" r="8" />
    <path d="M4 42c0-8 6-14 15-14M36 26v14M29 33h14" />
  </Base>
);

export const EnvelopeIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="10" width="38" height="28" rx="4" />
    <path d="m6 14 18 13 18-13" />
  </Base>
);

export const LockIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="21" width="30" height="21" rx="4" />
    <path d="M16 21v-5a8 8 0 0 1 16 0v5M24 29v6" />
  </Base>
);

export const ChevronRight = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const ExternalIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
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
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

export const ChurchIconLine = (p: IconProps) => (
  <Base {...p}>
    <path d="M24 4v8M20 8h8" />
    <path d="M24 12 12 22v20h24V22L24 12Z" />
    <path d="M20 42V31a4 4 0 0 1 8 0v11M4 42h40" />
  </Base>
);
