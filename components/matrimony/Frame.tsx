"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Footer } from "../Footer";
import { Header } from "../Header";
import { LogOut } from "./LogOut";

export interface Tab {
  label: string;
  href: string;
  /** How many things are waiting there. */
  count?: number;
  /** Other pages that belong to this tab. */
  also?: string[];
}

/** The site's header and footer, with the matrimony bar between them. */
export function Frame({ title, home = "/matrimony", tabs = [], who, after, children }: {
  /** Without a title there is no bar. */
  title?: string;
  home?: string;
  tabs?: Tab[];
  who?: string;
  /** Where logging out leads. */
  after?: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  // The most exact address wins, so a profile inside Matches lights up Matches and not Overview.
  const current = tabs
    .flatMap((t) => [t.href, ...(t.also ?? [])].map((at) => ({ at, href: t.href })))
    .filter(({ at }) => path === at || path.startsWith(`${at}/`))
    .sort((a, b) => b.at.length - a.at.length)[0]?.href;

  // On a phone the tabs scroll sideways. Bring the current one into view.
  useEffect(() => {
    const active = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (nav.current && active) nav.current.scrollLeft = active.offsetLeft - (nav.current.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="w-full flex-1 text-[#4a4744] [&_:is(a,button,select,input):focus-visible]:outline-[#7d1422]">
        {title && (
          <div className="bg-[#181716] text-white [&_:is(a,button):focus-visible]:!outline-[#ebd4a6]">
            <div className="jsc-container flex flex-wrap items-center justify-between gap-x-8 lg:min-h-[64px] lg:flex-nowrap">
              <Link href={home} className="py-3.5 text-[17px] font-bold tracking-[-0.01em] text-white lg:py-0">{title}</Link>
              {tabs.length > 0 && (
                <nav ref={nav} aria-label={title} className="relative order-last -mx-5 w-[calc(100%+40px)] overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-8 sm:w-[calc(100%+64px)] sm:px-8 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:p-0 [&::-webkit-scrollbar]:hidden">
                  <ul className="m-0 flex list-none gap-1 p-0">
                    {tabs.map((t) => (
                      <li key={t.href} className="shrink-0">
                        <Link href={t.href} aria-current={t.href === current ? "page" : undefined} className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-md px-3.5 text-[14px] font-semibold transition-colors ${t.href === current ? "bg-[#7d1422] text-white" : "text-white/80 hover:bg-white/[0.1] hover:text-white"}`}>
                          {t.label}
                          {!!t.count && <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] font-bold ${t.href === current ? "bg-white text-[#7d1422]" : "bg-[#ebd4a6] text-[#5b0d17]"}`}>{t.count}<span className="sr-only"> new</span></span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {who && after && (
                <div className="flex min-w-0 items-center gap-4 text-[14px] text-white/75">
                  <span className="truncate"><span className="sr-only">Logged in as </span>{who}</span>
                  <LogOut after={after} />
                </div>
              )}
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
