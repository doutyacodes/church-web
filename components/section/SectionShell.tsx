"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Header } from "../Header";
import { Footer } from "../Footer";

export interface SectionTab {
  label: string;
  href: string;
}

/**
 * Inner-section layout used by life.church: header, a sub-navigation bar
 * (section title on the left, tabs on the right), page content, footer.
 */
export function SectionShell({
  title,
  tabs,
  accent = "#191a18",
  tint = "#f6f6f6",
  children,
}: {
  title?: string;
  tabs?: SectionTab[];
  accent?: string;
  tint?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  // Stack the title above a scrollable tab row on small screens when the labels would not fit inline
  const stack =
    (title?.length ?? 0) + (tabs ?? []).reduce((n, t) => n + t.label.length, 0) > 36;
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 w-full">
        {title && (
        <div
          className="w-full border-t-2 border-b"
          style={{ backgroundColor: tint, borderTopColor: accent, borderBottomColor: "#e4e4e4" }}
        >
          <div
            className={`lc-container flex justify-between gap-x-3 ${
              stack ? "flex-col sm:flex-row sm:items-center" : "items-center"
            }`}
          >
            <p
              className={`text-[20px] sm:text-[24px] font-semibold leading-none m-0 ${
                stack ? "pt-4 pb-1 sm:py-[20px]" : "py-4 sm:py-[20px]"
              }`}
              style={{ color: accent }}
            >
              {title}
            </p>
            {tabs && tabs.length > 0 && (
              <nav aria-label={title} className="max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <ul className="flex items-stretch list-none m-0 p-0">
                  {tabs.map((t) => {
                    const active = pathname === t.href;
                    return (
                      <li key={t.href} className="flex">
                        <Link
                          href={t.href}
                          aria-current={active ? "page" : undefined}
                          className="relative flex items-center px-2 sm:px-5 py-4 sm:py-[20px] text-[12px] sm:text-[16px] font-semibold whitespace-nowrap transition-colors hover:opacity-80"
                          style={{ color: active ? accent : "#404041" }}
                        >
                          {t.label}
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 right-0 -bottom-px h-[3px] transition-opacity ${
                              active ? "opacity-100" : "opacity-0"
                            }`}
                            style={{ backgroundColor: accent }}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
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
