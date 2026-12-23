"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ABOUT_US_ITEMS,
  NavLinkItem,
  PRIMARY_NAV_ITEMS,
  WAYS_TO_CONNECT_ITEMS,
} from "@/lib/homepage";
import { usePreviewToast } from "./PreviewToastContext";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { notify } = usePreviewToast();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavLinkItem
  ) => {
    setMenuOpen(false);
    if (item.href.startsWith("/") || item.href.startsWith("http")) {
      return;
    }
    const targetId = item.href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "auto" });
      return;
    }
    e.preventDefault();
    notify(item.label, "Section preview — dedicated subpage coming next.");
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[999] isolate transform-gpu bg-white border-b border-[#e6e0d6] w-full"
    >
      <div className="jsc-container">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-6 h-[76px]"
        >
          {/* Left: Official Patriarchate Emblem + Wordmark + Primary Desktop Nav */}
          <div className="flex items-center min-w-0 gap-8 xl:gap-10">
            <Link
              href="/"
              aria-label="Jacobite Syriac Orthodox Church Home"
              className="shrink-0 inline-flex items-center gap-3 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jacobite/jschurch.png"
                alt="Jacobite Syriac Orthodox Church Emblem"
                width={44}
                height={44}
                className="w-11 h-11 object-contain shrink-0"
              />
              <span className="flex flex-col leading-[1.18]">
                <span className="text-[14px] font-extrabold tracking-[0.04em] uppercase text-[#181716] group-hover:text-[#7d1422] transition-colors">
                  Jacobite Syriac
                </span>
                <span className="text-[11px] font-semibold tracking-[0.11em] uppercase text-[#6a655e]">
                  Orthodox Church
                </span>
              </span>
            </Link>

            <ul className="hidden lg:flex items-center list-none m-0 p-0 gap-6 xl:gap-7">
              {PRIMARY_NAV_ITEMS.map((item) => {
                if (item.disabled) {
                  return (
                    <li key={item.id} className="relative shrink-0">
                      <span
                        aria-disabled="true"
                        className="inline-flex items-center h-[76px] text-[14px] font-semibold tracking-[-0.005em] border-b-2 border-transparent text-[#8c867c] cursor-default select-none whitespace-nowrap"
                      >
                        {item.label}
                      </span>
                    </li>
                  );
                }
                const isCurrent =
                  item.href.startsWith("/") &&
                  (pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/")));
                return (
                  <li key={item.id} className="relative shrink-0">
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`inline-flex items-center h-[76px] text-[14px] font-semibold tracking-[-0.005em] border-b-2 transition-colors whitespace-nowrap ${
                        isCurrent
                          ? "text-[#7d1422] border-[#7d1422]"
                          : "text-[#3a3835] border-transparent hover:text-[#7d1422] hover:border-[#7d1422]/40"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Sign In + Divider + Menu Trigger */}
          <ul className="flex items-center list-none m-0 p-0 shrink-0 gap-4 sm:gap-5">
            <li>
              <Link
                href="/matrimony/login"
                className="text-[14px] font-semibold text-[#3a3835] hover:text-[#7d1422] transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>
            </li>

            <li aria-hidden="true" className="hidden sm:block h-4 w-px bg-[#dfd8cc]" />

            <li>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="jsc-menu-modal"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className={`inline-flex items-center gap-2 text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                  menuOpen
                    ? "text-[#7d1422]"
                    : "text-[#181716] hover:text-[#7d1422]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="relative w-[18px] h-[10px] inline-block shrink-0"
                >
                  <span
                    className={`absolute left-0 top-0 h-[1.5px] w-[18px] bg-current transition-transform duration-200 ${
                      menuOpen ? "translate-y-[4px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[7px] h-[1.5px] w-[18px] bg-current transition-transform duration-200 ${
                      menuOpen ? "-translate-y-[3px] -rotate-45" : ""
                    }`}
                  />
                </span>
                <span className="sr-only sm:not-sr-only text-[13px] uppercase tracking-wider">
                  {menuOpen ? "Close" : "Menu"}
                </span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Expandable Full-Width Site Directory Drawer */}
      <section
        id="jsc-menu-modal"
        aria-label="Site navigation directory"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`absolute left-0 right-0 top-full z-[9999] bg-white border-b border-[#e5dfd5] shadow-[0_14px_30px_rgba(24,23,22,0.12)] max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
          menuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-1.5 invisible pointer-events-none"
        }`}
      >
        <div className="jsc-container py-6 space-y-8">
          {/* Mobile/Tablet Primary Links (<1024px) */}
          <div className="lg:hidden border-b border-[#e5dfd5] pb-4">
            <ul className="list-none m-0 p-0 divide-y divide-[#ece8e1]">
              {PRIMARY_NAV_ITEMS.map((item) => {
                if (item.disabled) {
                  return (
                    <li key={item.id}>
                      <span
                        aria-disabled="true"
                        className="flex flex-col py-3 px-2 cursor-default select-none"
                      >
                        <span className="text-[16px] font-bold text-[#8c867c]">
                          {item.label}
                        </span>
                        <span className="text-[14px] text-[#8c867c] mt-0.5">
                          {item.description}
                        </span>
                      </span>
                    </li>
                  );
                }
                const isCurrent =
                  item.href.startsWith("/") &&
                  (pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/")));
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                      className="flex flex-col py-3 px-2 rounded hover:bg-[#f8f6f2] transition-colors"
                    >
                      <span className="text-[16px] font-bold text-[#7d1422]">
                        {item.label}
                      </span>
                      <span className="text-[14px] text-[#55524d] mt-0.5">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Organizations & Community */}
            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6a655e] px-2 mb-3">
                Ministries &amp; Community
              </h2>
              <ul className="list-none m-0 p-0 space-y-1">
                {WAYS_TO_CONNECT_ITEMS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className="block p-3 rounded-lg hover:bg-[#f8f6f2] transition-colors group"
                    >
                      <span className="block text-[15px] font-bold text-[#181716] group-hover:text-[#7d1422]">
                        {item.label}
                      </span>
                      <span className="block text-[13.5px] text-[#55524d] mt-0.5 leading-snug">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Church Heritage & Portals */}
            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#6a655e] px-2 mb-3">
                Church &amp; Resources
              </h2>
              <ul className="list-none m-0 p-0 space-y-1">
                {ABOUT_US_ITEMS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                      className="block p-3 rounded-lg hover:bg-[#f8f6f2] transition-colors group"
                    >
                      <span className="block text-[15px] font-bold text-[#181716] group-hover:text-[#7d1422]">
                        {item.label}
                      </span>
                      <span className="block text-[13.5px] text-[#55524d] mt-0.5 leading-snug">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
