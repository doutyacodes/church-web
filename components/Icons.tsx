import React from "react";

export function LcMarkSvg({
  className = "w-8 h-5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 42 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11.5 2L3 20.5H16.5L18.7 15.8H10.5L16.8 2H11.5Z"
        fill={color}
      />
      <path
        d="M27.2 2L18.8 20.5H33.8L36 15.8H26.4L30.2 7.5H38.2L40.4 2.8H27.2V2Z"
        fill={color}
      />
    </svg>
  );
}

export function LifeChurchLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LcMarkSvg className="w-[34px] h-[21px]" color="#2d2d2e" />
      <span
        className="text-[19px] sm:text-[21px] font-light tracking-[0.06em] text-[#2d2d2e] uppercase leading-none"
        style={{ fontWeight: 300 }}
      >
        LIFE.CHURCH
      </span>
    </span>
  );
}

export function UserAvatarSvg({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="11" fill="#c6c6c6" />
      <circle cx="12" cy="9" r="3.6" fill="#ffffff" />
      <path
        d="M5.6 19.2C6.9 16.4 9.2 15 12 15C14.8 15 17.1 16.4 18.4 19.2"
        fill="#ffffff"
      />
    </svg>
  );
}

export function LocationPinAlertSvg({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-6-5.35-6-10.5a6 6 0 1 1 12 0C18 15.65 12 21 12 21Z" />
      <line x1="12" y1="7.5" x2="12" y2="11" />
      <circle cx="12" cy="13.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function SelectDoubleChevronSvg({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 3H13L8 9L3 3Z" fill="#191a18" />
      <path
        d="M3.5 9.5L8 14L12.5 9.5"
        stroke="#191a18"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExternalLinkSvg({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10.5 3H15V7.5" />
      <path d="M15 3L8.5 9.5" />
      <path d="M13 10.5V14C13 14.55 12.55 15 12 15H4C3.45 15 3 14.55 3 14V6C3 5.45 3.45 5 4 5H7.5" />
    </svg>
  );
}

export function ChristmasBannerGraphic({
  className = "w-[290px] sm:w-[320px] h-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 440 150"
      fill="none"
      role="img"
      aria-label="Christmas at Life.Church"
      className={className}
    >
      {/* Ribbon bow centered above Christmas */}
      <path
        d="M217 34C202 25 178 10 182 3C186 -3 208 7 219 29C230 7 252 -3 256 3C260 10 236 25 221 34"
        stroke="#f3e6cf"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M142 42C190 34 250 34 298 42"
        stroke="#f3e6cf"
        strokeWidth="9"
        strokeLinecap="butt"
      />

      {/* @ symbol cleanly spaced to the left */}
      <text
        x="34"
        y="102"
        fill="#f3e6cf"
        fontSize="44"
        fontWeight="300"
        fontFamily="Georgia, serif"
        opacity="0.92"
      >
        @
      </text>

      {/* Main Christmas condensed lettering */}
      <text
        x="218"
        y="110"
        textAnchor="middle"
        fill="#f3e6cf"
        fontSize="54"
        fontWeight="700"
        letterSpacing="-1"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        Christmas
      </text>

      {/* Small circular Life.Church badge cleanly spaced to the right */}
      <g transform="translate(396, 92)">
        <circle
          cx="0"
          cy="0"
          r="21"
          stroke="#f3e6cf"
          strokeWidth="1.5"
          opacity="0.92"
        />
        <text
          x="0"
          y="-2"
          textAnchor="middle"
          fill="#f3e6cf"
          fontSize="10"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          Life.
        </text>
        <text
          x="0"
          y="9"
          textAnchor="middle"
          fill="#f3e6cf"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          Church
        </text>
      </g>
    </svg>
  );
}

export function PrayerHandsCircleIcon({
  className = "w-[100px] h-[100px] shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="39" fill="#ffba0c" />
      <g
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M51 30L37 56C35.8 58.2 36.7 61 38.9 62.1C41.1 63.2 43.8 62.3 45 60.1L56 40" />
        <path d="M56 32L44 55C42.9 57.1 43.7 59.7 45.8 60.8C47.9 61.9 50.5 61.1 51.6 59L62.5 38.5" />
        <path d="M36 60L30 68" />
        <path d="M47 61L41 70" />
        <path d="M58 55L53 67" />
        <path d="M52 38L57 46C58.8 49.2 60.5 52 57.5 56" />
      </g>
    </svg>
  );
}

export function LifeGroupCircleIcon({
  className = "w-[100px] h-[100px] shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="39" fill="#0d9b76" />
      <g
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="42" cy="43" r="6.5" />
        <path d="M31 61C31 55.2 35.9 51 42 51C48.1 51 53 55.2 53 61" />
        <circle cx="59" cy="45" r="5.5" />
        <path d="M53 54.5C54.7 52.8 57 52 59.5 52C64.8 52 69 55.6 69 61" />
      </g>
    </svg>
  );
}

export function NewHereCircleIcon({
  className = "w-[100px] h-[100px] shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="39" fill="#36d3e8" />
      <g
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="50" cy="42" r="7" />
        <path d="M38 61C38 54.8 43.4 51 50 51C56.6 51 62 54.8 62 61" />
        <line x1="50" y1="57.5" x2="50" y2="65.5" />
        <line x1="46" y1="61.5" x2="54" y2="61.5" />
      </g>
    </svg>
  );
}

export function SocialCircleIcon({
  platform,
}: {
  platform: "facebook" | "instagram" | "tiktok" | "youtube" | "linkedin";
}) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black text-white hover:bg-[#2d2d2e] transition-colors">
      {platform === "facebook" && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.8 20v-7.2h2.4l.4-2.8h-2.8V8.2c0-.8.2-1.4 1.4-1.4h1.5V4.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8.4v2.8h2.4V20h3Z" />
        </svg>
      )}
      {platform === "instagram" && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
        </svg>
      )}
      {platform === "tiktok" && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M15.6 4c.4 1.8 1.6 3.1 3.4 3.4v2.6a6.2 6.2 0 0 1-3.4-1v5.9a5.2 5.2 0 1 1-4.5-5.1v2.7a2.6 2.6 0 1 0 1.9 2.5V4h2.6Z" />
        </svg>
      )}
      {platform === "youtube" && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M20.2 7.6a2.3 2.3 0 0 0-1.6-1.6C17.2 5.6 12 5.6 12 5.6s-5.2 0-6.6.4A2.3 2.3 0 0 0 3.8 7.6 24 24 0 0 0 3.4 12a24 24 0 0 0 .4 4.4 2.3 2.3 0 0 0 1.6 1.6c1.4.4 6.6.4 6.6.4s5.2 0 6.6-.4a2.3 2.3 0 0 0 1.6-1.6c.4-1.4.4-4.4.4-4.4s0-3-.4-4.4ZM10.3 14.7V9.3L15 12l-4.7 2.7Z" />
        </svg>
      )}
      {platform === "linkedin" && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M6.8 8.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM5.3 18.7h3V10h-3v8.7Zm4.9-8.7h2.8v1.2h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.7v4.3h-3v-3.8c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2v3.9h-3V10Z" />
        </svg>
      )}
    </span>
  );
}
