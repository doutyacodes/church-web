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
import { LifeChurchLogo, UserAvatarSvg } from "./Icons";
import { usePreviewToast } from "./PreviewToastContext";
import { useAuth } from "./AuthContext";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { notify } = usePreviewToast();
  const { user, unreadNotifications, logout } = useAuth();

  useEffect(() => {
    if (!menuOpen && !profileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setProfileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen, profileMenuOpen]);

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
    notify(
      item.label,
      "Preview mode — this subpage will be connected in the next phase."
    );
  };

  return (
    <header ref={headerRef} className="relative z-[100] bg-white w-full">
      <div className="lc-container py-6">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between h-[33px]"
        >
          {/* Left: Brand Logo + Desktop Nav Links */}
          <div className="flex items-center min-w-0">
            <Link
              href="/"
              aria-label="Life.Church Home"
              className="mr-4 lg:mr-6 shrink-0 inline-flex items-center"
            >
              <LifeChurchLogo />
            </Link>

            <ul className="hidden lg:flex items-center list-none m-0 p-0">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isCurrent =
                  item.href.startsWith("/") &&
                  (pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/")));
                return (
                  <li key={item.id} className="mr-4 last:mr-0 relative shrink-0">
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`inline-block text-[14px] font-semibold uppercase leading-6 transition-colors whitespace-nowrap ${
                        isCurrent
                          ? "text-[#404041] border-b-2 border-[#009ecc]"
                          : menuOpen
                            ? "text-[#444444] hover:text-[#0ea9d6]"
                            : "text-[#9f9fa0] hover:text-[#0ea9d6]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.isLive && (
                      <span className="live-status-pulse absolute left-0 -bottom-[15px] text-[9px] font-semibold uppercase leading-none tracking-normal whitespace-nowrap pointer-events-none select-none">
                        LIVE NOW
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Log In / Profile Dropdown + Menu Toggle */}
          <ul className="flex items-center list-none m-0 p-0 shrink-0">
            <li className="mr-5 relative">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setProfileMenuOpen((prev) => !prev);
                    }}
                    aria-expanded={profileMenuOpen}
                    aria-haspopup="menu"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold uppercase leading-6 text-[#404041] hover:text-[#b91c1c] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {user.avatarUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={user.avatarUrl}
                        alt=""
                        className="w-7 h-7 rounded-full object-cover border border-[#e5e5e5]"
                      />
                    ) : (
                      <UserAvatarSvg className="w-6 h-6 shrink-0" />
                    )}
                    <span className="hidden sm:inline max-w-[120px] truncate">
                      {user.name.split(" ")[0]}
                    </span>
                    {unreadNotifications > 0 && (
                      <span
                        className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#b91c1c] text-white text-[10px] font-bold"
                        aria-label={`${unreadNotifications} unread notifications`}
                      >
                        {unreadNotifications}
                      </span>
                    )}
                  </button>

                  {profileMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Account menu"
                      className="absolute right-0 top-[calc(100%+14px)] w-64 bg-white border border-[#e5e5e5] rounded-lg shadow-[0_12px_32px_rgba(0,0,0,0.12)] py-2 z-[120]"
                    >
                      <div className="px-4 py-2.5 border-b border-[#ececec]">
                        <p className="text-[14px] font-bold text-[#191a18] truncate">
                          {user.name}
                        </p>
                        <p className="text-[12px] text-[#777779] truncate">
                          {user.email}
                        </p>
                        {user.role === "admin" && (
                          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca]">
                            Admin
                          </span>
                        )}
                      </div>
                      <Link
                        href="/coupled"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="block px-4 py-2.5 text-[14px] font-semibold text-[#191a18] hover:bg-[#fef2f2] hover:text-[#b91c1c] transition-colors"
                      >
                        Qoupled Home
                      </Link>
                      <Link
                        href="/coupled/browse"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="block px-4 py-2.5 text-[14px] text-[#404041] hover:bg-[#f7f7f7] transition-colors"
                      >
                        Browse Matrimony Profiles
                      </Link>
                      <Link
                        href="/coupled/dashboard"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-[14px] text-[#404041] hover:bg-[#f7f7f7] transition-colors"
                      >
                        <span>My Dashboard</span>
                        {unreadNotifications > 0 && (
                          <span className="px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#b91c1c] text-white">
                            {unreadNotifications}
                          </span>
                        )}
                      </Link>
                      <Link
                        href="/coupled/messages"
                        role="menuitem"
                        onClick={() => setProfileMenuOpen(false)}
                        className="block px-4 py-2.5 text-[14px] text-[#404041] hover:bg-[#f7f7f7] transition-colors"
                      >
                        Messages
                      </Link>
                      {user.role === "admin" && (
                        <Link
                          href="/coupled/admin"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className="block px-4 py-2.5 text-[14px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] transition-colors border-t border-[#f0f0f0]"
                        >
                          Matrimony Admin Panel
                        </Link>
                      )}
                      <button
                        type="button"
                        role="menuitem"
                        onClick={async () => {
                          setProfileMenuOpen(false);
                          await logout();
                        }}
                        className="w-full text-left px-4 py-2.5 text-[14px] text-[#666667] hover:bg-[#f7f7f7] hover:text-[#191a18] border-t border-[#ececec] mt-1 cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold uppercase leading-6 text-[#404041] hover:text-[#009ecc] transition-colors whitespace-nowrap"
                  aria-label="Log in to your account"
                >
                  <UserAvatarSvg className="w-6 h-6 shrink-0" />
                  <span className="hidden sm:inline">LOG IN</span>
                </Link>
              )}
            </li>
            <li>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="lc-menu-modal"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`inline-flex items-center gap-2 text-[14px] font-semibold uppercase leading-6 transition-colors cursor-pointer whitespace-nowrap ${
                  menuOpen
                    ? "text-[#009ecc]"
                    : "text-[#404041] hover:text-[#009ecc]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="relative w-[15px] h-[10px] inline-block shrink-0"
                >
                  <span
                    className={`absolute left-0 top-0 h-[2px] w-[15px] bg-[#444] transition-transform duration-200 ${
                      menuOpen ? "translate-y-[4px] rotate-45 bg-[#009ecc]" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[4px] h-[2px] w-[15px] bg-[#444] transition-opacity duration-200 ${
                      menuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[8px] h-[2px] w-[15px] bg-[#444] transition-transform duration-200 ${
                      menuOpen ? "-translate-y-[4px] -rotate-45 bg-[#009ecc]" : ""
                    }`}
                  />
                </span>
                <span className="hidden sm:inline">MENU</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Expandable Full-Width MENU Drawer */}
      <section
          id="lc-menu-modal"
          aria-label="Site navigation menu"
          inert={!menuOpen}
          aria-hidden={!menuOpen}
          className={`absolute left-0 right-0 top-full z-[9999] bg-white/[0.97] shadow-[0px_6px_9px_rgba(0,0,0,0.1)] max-h-[calc(100dvh-81px)] overflow-y-auto overscroll-contain transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
            menuOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-1.5 invisible pointer-events-none"
          }`}
        >
          <div className="max-w-[1000px] mx-auto px-0 py-2 sm:py-0">
            {/* Mobile/Tablet Primary Links (<1024px) */}
            <div className="lg:hidden mb-4">
              <ul className="list-none m-0 p-0">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isCurrent =
                    item.href.startsWith("/") &&
                  (pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/")));
                  return (
                    <li key={item.id} className="border-b border-[#dddddd]">
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
 rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
 aria-current={isCurrent ? "page" : undefined}
                        onClick={(e) => handleNavClick(e, item)}
                        className="flex flex-col sm:flex-row sm:items-baseline px-4 py-3 hover:bg-[#e7faff] transition-colors group"
                      >
                        <span className="sm:w-[22%] sm:mr-[4%] shrink-0 text-[16px] font-bold text-[#009ecc] leading-[25.6px] group-hover:text-[#008bb2]">
                          {item.label}
                        </span>
                        <span className="sm:w-[74%] text-[16px] font-light text-[#444444] leading-[25.6px] mt-1 sm:mt-0">
                          {item.description}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Block 1: Ways to Connect */}
            <div className="pb-4 sm:py-4 sm:mb-8 sm:border-b sm:border-[#ddd]">
              <h2 className="text-[22px] sm:text-[24px] font-bold leading-[1.6] text-black px-4 mb-2">
                Ways to Connect
              </h2>
              <ul className="list-none m-0 p-0">
                {WAYS_TO_CONNECT_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-[#dddddd] sm:border-b-0"
                  >
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
 rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
 onClick={(e) => handleNavClick(e, item)}
                      className="flex flex-col sm:flex-row sm:items-baseline px-4 py-3 sm:py-[12.8px] hover:bg-[#e7faff] sm:rounded transition-colors group"
                    >
                      <span className="sm:w-[22%] sm:mr-[4%] shrink-0 text-[16px] font-bold text-[#009ecc] leading-[25.6px] group-hover:text-[#008bb2]">
                        {item.label}
                      </span>
                      <span className="sm:w-[74%] text-[16px] font-light text-[#444444] leading-[25.6px] mt-1 sm:mt-0">
                        {item.description}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Block 2: About Us */}
            <div className="pt-2 pb-6 sm:py-4 sm:mb-8">
              <h2 className="text-[22px] sm:text-[24px] font-bold leading-[1.6] text-black px-4 mb-2">
                About Us
              </h2>
              <ul className="list-none m-0 p-0">
                {ABOUT_US_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-[#dddddd] sm:border-b-0 last:border-b-0"
                  >
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
 rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
 onClick={(e) => handleNavClick(e, item)}
                      className="flex flex-col sm:flex-row sm:items-baseline px-4 py-3 sm:py-[12.8px] hover:bg-[#e7faff] sm:rounded transition-colors group"
                    >
                      <span className="sm:w-[22%] sm:mr-[4%] shrink-0 text-[16px] font-bold text-[#009ecc] leading-[25.6px] group-hover:text-[#008bb2]">
                        {item.label}
                      </span>
                      <span className="sm:w-[74%] text-[16px] font-light text-[#444444] leading-[25.6px] mt-1 sm:mt-0">
                        {item.description}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
    </header>
  );
}
