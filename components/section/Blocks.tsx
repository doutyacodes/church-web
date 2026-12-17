import React from "react";
import Image from "next/image";
import { PillLink } from "./PillLink";
import { ChevronRight } from "./Icons";

export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

/** Dummy Pexels photo (placeholder until real church photography is supplied) */
export const pexels = (id: number | string, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Verified Pexels ids */
export const PX = {
  youthStudy: 6147369,
  youthOutside: 6146978,
  handsTogether: 3280130,
  teamHuddle: 3184436,
  meeting: 3184339,
  meetingHandshake: 3184465,
  smallGroup: 1595385,
  mentor: 7551606,
  kidsClass: 8471835,
  familyPlay: 2253879,
  concertCrowd: 1105666,
  audience: 2774556,
  desk: 4144923,
  creative: 4491461,
  laptopTeam: 3184418,
  coder: 1181244,
} as const;

/** Dummy Unsplash photo ids (placeholder until real church photography is supplied) */
export const IMG = {
  worshipHands: "1438232992991-995b7058bbb3",
  jesusCrowd: "1507692049790-de58290a4334",
  friendsSunset: "1511632765486-a01980e01a18",
  friendsGroup: "1529156069898-49953e39b3ac",
  family: "1491438590914-bc09fcaaf77a",
  kid: "1503454537195-1dcabb73ffb9",
  woman: "1544717305-2782549b5136",
  concert: "1516450360452-9312f5e86fc7",
  bible: "1504052434569-70ad5836ab65",
  volunteer: "1559027615-cd4628902d4a",
  kidsSmiling: "1488521787991-ed7bbaae773c",
  donation: "1593113598332-cd288d649433",
  handshake: "1521791136064-7986c2920216",
  laptops: "1522202176988-66273c2fd55f",
  phone: "1423666639041-f56000c27a9a",
  books: "1512820790803-83ca734da794",
  christmas: "1543589077-47d81606c1bf",
  campfire: "1478131143081-80f7f84ca84d",
  crowd: "1517457373958-b7bdd4587205",
  notes: "1529070538774-1843cb3265df",
  coins: "1532629345422-7515f3d16bb6",
  church: "1519491050282-cf00c82424b4",
  steps: "1476480862126-209bfaa8edc8",
  concertPhone: "1501281668745-f7f57925c3b4",
  passion: "1455849318743-b2233052fcff",
  office: "1497366216548-37526070297c",
  stageTalk: "1556761175-5973dc0f32e7",
} as const;

export interface Cta {
  label: string;
  href: string;
  outline?: boolean;
  chevron?: boolean;
  icon?: React.ReactNode;
}

export function CtaRow({
  ctas,
  tone = "onDark",
  center = false,
}: {
  ctas?: Cta[];
  tone?: "onDark" | "onLight";
  center?: boolean;
}) {
  if (!ctas?.length) return null;
  return (
    <div
      className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${
        center ? "justify-center items-center" : ""
      }`}
    >
      {ctas.map((c) => (
        <PillLink
          key={c.label}
          href={c.href}
          tone={tone}
          outline={c.outline}
          icon={c.icon}
          trailing={c.chevron ? <ChevronRight className="w-4 h-4 shrink-0" /> : undefined}
        >
          {c.label}
        </PillLink>
      ))}
    </div>
  );
}

/** Full-bleed photo hero with dark overlay (life.church inner-page hero) */
export function PhotoHero({
  image,
  title,
  body,
  ctas,
  align = "center",
  id = "page-hero",
  badge,
}: {
  image: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  ctas?: Cta[];
  align?: "center" | "left";
  id?: string;
  badge?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden w-full bg-[#191a18] text-white"
    >
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: center
            ? "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)"
            : "linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.12) 100%)",
        }}
      />
      <div
        className={`relative z-10 lc-container py-16 sm:py-24 min-h-[460px] sm:min-h-[560px] flex items-center ${
          center ? "justify-center text-center" : ""
        }`}
      >
        <div className={center ? "max-w-[900px]" : "max-w-[860px]"}>
          {badge && <div className="mb-5">{badge}</div>}
          <h1
            id={id}
            className="text-[40px] sm:text-[72px] font-black leading-none tracking-[-0.02em] mb-6"
          >
            {title}
          </h1>
          {body && (
            <p className="text-[20px] sm:text-[24px] leading-[1.45] mb-8">
              {body}
            </p>
          )}
          <CtaRow ctas={ctas} center={center} />
        </div>
      </div>
    </section>
  );
}

/** Flat colour hero with centered text */
export function ColorHero({
  bg,
  title,
  body,
  ctas,
  id = "page-hero",
}: {
  bg: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  ctas?: Cta[];
  id?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className="w-full text-white"
      style={{ backgroundColor: bg }}
    >
      <div className="max-w-[820px] mx-auto px-4 py-14 sm:py-24 text-center">
        <h1
          id={id}
          className="text-[40px] sm:text-[64px] font-black leading-none mb-6"
        >
          {title}
        </h1>
        {body && (
          <p className="text-[20px] sm:text-[24px] leading-[1.45] mb-8">{body}</p>
        )}
        <CtaRow ctas={ctas} center />
      </div>
    </section>
  );
}

type Bg = "white" | "gray" | "dark" | string;

function bgStyle(bg: Bg) {
  if (bg === "white") return { className: "bg-white text-[#404041]" };
  if (bg === "gray") return { className: "bg-[#f6f6f6] text-[#404041]" };
  if (bg === "dark") return { className: "bg-[#191a18] text-white" };
  return { className: "text-white", style: { backgroundColor: bg } };
}

/** Centered icon + heading + text + CTAs band */
export function IconBand({
  icon,
  eyebrow,
  title,
  subtitle,
  body,
  ctas,
  bg = "white",
  accent = "#191a18",
  compact = false,
}: {
  compact?: boolean;
  icon?: React.ReactNode;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  body?: React.ReactNode;
  ctas?: Cta[];
  bg?: Bg;
  accent?: string;
}) {
  const b = bgStyle(bg);
  const light = bg === "white" || bg === "gray";
  return (
    <section className={`w-full py-14 sm:py-20 ${b.className}`} style={b.style}>
      <div className="max-w-[720px] mx-auto px-4 text-center">
        {icon && (
          <div className="mx-auto mb-4 flex justify-center" style={{ color: light ? accent : "#fff" }}>
            {icon}
          </div>
        )}
        {eyebrow && (
          <p
            className="text-[14px] font-semibold uppercase tracking-[0.08em] mb-2"
            style={{ color: light ? accent : undefined }}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-black leading-none mb-5 ${
            compact
              ? "text-[26px] sm:text-[32px] !font-bold !leading-[1.25]"
              : "text-[36px] sm:text-[64px]"
          } ${light ? "text-[#191a18]" : ""}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`text-[24px] sm:text-[32px] font-semibold leading-[1.3] mb-4 ${
              light ? "text-[#191a18]" : ""
            }`}
          >
            {subtitle}
          </p>
        )}
        {body && (
          <div className="text-[20px] sm:text-[24px] leading-[1.45] mb-8 space-y-3">{body}</div>
        )}
        <CtaRow ctas={ctas} tone={light ? "onLight" : "onDark"} center />
      </div>
    </section>
  );
}

export interface FeatureCard {
  icon?: React.ReactNode;
  image?: string;
  title: string;
  body: string;
  cta?: Cta;
}

/** Grid of white cards on a coloured/neutral band (icon or image on top) */
export function CardGrid({
  heading,
  intro,
  cards,
  bg = "gray",
  accent = "#191a18",
  cols = 3,
  small = false,
}: {
  heading?: string;
  intro?: string;
  cards: FeatureCard[];
  bg?: Bg;
  accent?: string;
  cols?: 2 | 3 | 4;
  small?: boolean;
}) {
  const b = bgStyle(bg);
  const light = bg === "white" || bg === "gray";
  const colCls =
    cols === 2
      ? "sm:grid-cols-2"
      : cols === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className={`w-full py-14 sm:py-20 ${b.className}`} style={b.style}>
      <div className="lc-container">
        {(heading || intro) && (
          <div className="max-w-[720px] mx-auto text-center mb-10">
            {heading && (
              <h2
                className={`font-black leading-none mb-4 ${
                  small ? "text-[32px] sm:text-[40px]" : "text-[36px] sm:text-[64px]"
                } ${light ? "text-[#191a18]" : ""}`}
              >
                {heading}
              </h2>
            )}
            {intro && (
              <p className="text-[20px] sm:text-[24px] leading-[1.45]">{intro}</p>
            )}
          </div>
        )}
        <ul className={`list-none m-0 p-0 grid grid-cols-1 ${colCls} gap-4 lg:gap-6`}>
          {cards.map((c) => (
            <li
              key={c.title}
              className="lc-action-card flex flex-col overflow-hidden text-center text-[#404041]"
            >
              {c.image && (
                <div className="relative aspect-[16/9] w-full bg-[#ececec]">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-col flex-1 p-6">
                {c.icon && (
                  <div className="mx-auto mb-3" style={{ color: accent }}>
                    {c.icon}
                  </div>
                )}
                <h3 className="text-[20px] font-bold text-[#191a18] mb-2">
                  {c.title}
                </h3>
                <p className="text-[16px] leading-[1.5] mb-5 flex-1">{c.body}</p>
                {c.cta && (
                  <div className="flex justify-center">
                    <PillLink
                      href={c.cta.href}
                      tone="onLight"
                      outline={c.cta.outline ?? true}
                    >
                      {c.cta.label}
                    </PillLink>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two-column row: visual on one side, heading/text/CTA on the other */
export function SplitRow({
  visual,
  title,
  body,
  ctas,
  reverse = false,
  bg = "white",
  eyebrow,
  subtitle,
  plainTitle = false,
  accent = "#191a18",
}: {
  plainTitle?: boolean;
  visual: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  body: React.ReactNode;
  ctas?: Cta[];
  reverse?: boolean;
  bg?: Bg;
  eyebrow?: string;
  accent?: string;
}) {
  const b = bgStyle(bg);
  const light = bg === "white" || bg === "gray";
  return (
    <section className={`w-full py-12 sm:py-20 ${b.className}`} style={b.style}>
      <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className={`flex justify-center ${reverse ? "md:order-2" : ""}`}>
          {visual}
        </div>
        <div className="text-center md:text-left">
          {eyebrow && (
            <p
              className="text-[14px] font-semibold uppercase tracking-[0.08em] mb-2"
              style={{ color: light ? accent : undefined }}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={`${
              plainTitle ? "text-[26px] sm:text-[32px] font-bold leading-[1.25]" : "text-[32px] sm:text-[40px] font-black leading-[1.1]"
            } mb-3 ${light ? "text-[#191a18]" : ""}`}
          >
            {title}
          </h2>
          {subtitle && (
            <h3
              className={`text-[22px] sm:text-[32px] font-semibold leading-[1.25] mb-4 ${
                light ? "text-[#191a18]" : ""
              }`}
            >
              {subtitle}
            </h3>
          )}
          <div className="text-[18px] sm:text-[20px] leading-[1.5] mb-7 space-y-3">{body}</div>
          <div className="flex md:block justify-center">
            <CtaRow ctas={ctas} tone={light ? "onLight" : "onDark"} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Round icon badge used as the visual in SplitRow */
export function IconBadge({
  children,
  color = "#191a18",
  bg = "#f0f0f0",
}: {
  children: React.ReactNode;
  color?: string;
  bg?: string;
}) {
  return (
    <div
      className="flex items-center justify-center w-[160px] h-[160px] sm:w-[220px] sm:h-[220px] rounded-full"
      style={{ backgroundColor: bg, color }}
    >
      {children}
    </div>
  );
}

/** Expandable question list in a white card, grouped with a small caption */
export function FaqGroups({
  groups,
  accent = "#191a18",
}: {
  groups: { title: string; items: { q: string; a: React.ReactNode }[] }[];
  accent?: string;
}) {
  return (
    <>
      {groups.map((g) => (
        <div key={g.title} className="mb-10 last:mb-0">
          <h3
            className="text-[14px] font-bold uppercase tracking-[0.08em] mb-3"
            style={{ color: accent }}
          >
            {g.title}
          </h3>
          <div className="rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] divide-y divide-[#ececec]">
            {g.items.map((item) => (
              <details key={item.q} className="group px-5 sm:px-6">
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-[18px] sm:text-[20px] font-bold text-[#191a18] [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-open:rotate-90" />
                </summary>
                <div className="pb-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#404041]">
                  {typeof item.a === "string" ? <p>{item.a}</p> : item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

/** Generated album-art style cover (gradient + title) */
export function Cover({
  title,
  subtitle,
  from,
  to,
  className = "",
}: {
  title: string;
  subtitle?: string;
  from: string;
  to: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${title} cover art`}
      className={`relative aspect-square w-full rounded-[10px] overflow-hidden text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] ${className}`}
      style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <span className="text-[clamp(18px,3.2vw,34px)] font-black leading-[1.05] uppercase tracking-wide drop-shadow-sm">
          {title}
        </span>
        {subtitle && (
          <span className="mt-1 text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.12em] opacity-85">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

/** Rounded photo used inside split rows (replaces icon badges on the real site's rows) */
export function Photo({
  src,
  alt = "",
  ratio = "aspect-[4/3]",
  className = "",
}: {
  src: string;
  alt?: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full max-w-[568px] ${ratio} rounded-[8px] overflow-hidden bg-[#ececec] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 568px"
        className="object-cover"
      />
    </div>
  );
}

/** YouTube-style video thumbnail with a play button (links out) */
export function VideoThumb({
  src,
  href = "https://www.youtube.com/user/LifeChurchtv",
  label,
}: {
  src: string;
  href?: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch: ${label}`}
      className="group relative block w-full max-w-[584px] aspect-video overflow-hidden rounded-[4px] bg-black"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 584px"
        className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute left-3 top-3 right-3 text-white text-[14px] font-semibold drop-shadow">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[48px] w-[68px] items-center justify-center rounded-[12px] bg-[#ff0000] transition-transform group-hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#fff">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </a>
  );
}

/** Round brand mark used above hero headings (like Switch's circular logo) */
export function CircleMark({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[84px] w-[84px] sm:h-[100px] sm:w-[100px] items-center justify-center rounded-full bg-white text-[#191a18]">
      {children}
    </span>
  );
}

/** Text wordmark badge (stand-in for a ministry logo) */
export function Wordmark({ text, color = "#fff" }: { text: string; color?: string }) {
  return (
    <span
      className="inline-block text-[28px] sm:text-[40px] font-black italic tracking-tight leading-none"
      style={{ color }}
    >
      {text}
    </span>
  );
}

/** Full-width photo band with centered icon, title, text and CTAs (e.g. "New to Life.Church?") */
export function PhotoBand({
  image,
  icon,
  title,
  body,
  primary,
  secondary,
  iconBg = "#36d3e8",
}: {
  image: string;
  icon?: React.ReactNode;
  title: string;
  body?: string;
  primary?: Cta;
  secondary?: Cta;
  iconBg?: string;
}) {
  return (
    <section className="relative overflow-hidden w-full text-white text-center">
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div className="relative z-10 max-w-[720px] mx-auto px-4 py-16 sm:py-[104px] flex flex-col items-center">
        {icon && (
          <span
            className="mb-6 inline-flex h-[78px] w-[78px] items-center justify-center rounded-full text-white"
            style={{ backgroundColor: iconBg }}
          >
            {icon}
          </span>
        )}
        <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.2] mb-3">{title}</h2>
        {body && <p className="text-[18px] sm:text-[24px] leading-[1.4] mb-7">{body}</p>}
        {primary && (
          <PillLink href={primary.href} className="mb-4">
            {primary.label}
          </PillLink>
        )}
        {secondary && (
          <a
            href={secondary.href}
            className="inline-flex items-center gap-1.5 text-[16px] font-semibold hover:underline"
          >
            {secondary.label}
            <ChevronRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </section>
  );
}
