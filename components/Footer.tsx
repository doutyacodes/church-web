"use client";

import React from "react";
import Link from "next/link";
import {
  FOOTER_FAITH_LIFE_LINKS,
  FOOTER_GET_INVOLVED_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_OUR_CHURCH_LINKS,
} from "@/lib/homepage";

export function Footer() {
  return (
    <footer className="bg-white w-full text-[#3a3835] border-t border-[#e5dfd5]">
      <div className="jsc-container py-12 sm:py-14">
        {/* Top Church Identity Row */}
        <div className="pb-8 border-b border-[#ece8e1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jacobite/jschurch.png"
              alt="Jacobite Syriac Orthodox Church Emblem"
              width={46}
              height={46}
              loading="lazy"
              className="w-[46px] h-[46px] object-contain shrink-0"
            />
            <div>
              <p className="text-[15px] font-extrabold uppercase tracking-[0.04em] text-[#181716]">
                Jacobite Syriac Orthodox Church
              </p>
              <p className="text-[14px] text-[#6a655e] mt-0.5">
                Ancient Faith. Living Tradition.
              </p>
            </div>
          </div>

          <p className="text-[13px] text-[#6a655e]">
            Under the Holy Apostolic See of Antioch and All the East
          </p>
        </div>

        {/* 3 Balanced Navigation Columns */}
        <div className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-[#ece8e1]">
          <div>
            <h2 className="text-[14px] font-bold text-[#181716] mb-3.5">
              Our Church
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_OUR_CHURCH_LINKS.map((item) => {
                const isExt = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={isExt ? "_blank" : undefined}
                      rel={isExt ? "noopener noreferrer" : undefined}
                      className="text-[#55524d] hover:text-[#7d1422] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="text-[14px] font-bold text-[#181716] mb-3.5">
              Faith &amp; Life
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_FAITH_LIFE_LINKS.map((item) => {
                const isExt = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={isExt ? "_blank" : undefined}
                      rel={isExt ? "noopener noreferrer" : undefined}
                      className="text-[#55524d] hover:text-[#7d1422] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="text-[14px] font-bold text-[#181716] mb-3.5">
              Get Involved
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_GET_INVOLVED_LINKS.map((item) => {
                const isExt = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={isExt ? "_blank" : undefined}
                      rel={isExt ? "noopener noreferrer" : undefined}
                      className="text-[#55524d] hover:text-[#7d1422] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Social + Legal Row */}
        <div className="pt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <a
                href="https://www.youtube.com/@MalankaraVision1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Malankara Vision on YouTube"
                className="text-[#3a3835] hover:text-[#7d1422] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/jacobitechurch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jacobite Syriac Orthodox Church on Facebook"
                className="text-[#3a3835] hover:text-[#7d1422] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                >
                  <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://malankaravision.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Malankara Vision"
                className="text-[#3a3835] hover:text-[#7d1422] transition-colors"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>

            <div className="text-[13px] text-[#6a655e] flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href="mailto:info@jacobiteonline.com"
                className="hover:text-[#7d1422] transition-colors"
              >
                info@jacobiteonline.com
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href="https://wa.me/918606815628"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7d1422] transition-colors"
              >
                WhatsApp Support
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#6a655e]">
            <p>&copy; 2026 Jacobite Syriac Orthodox Church.</p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {FOOTER_LEGAL_LINKS.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#181716] transition-colors"
                  >
                    {item.label}
                  </Link>
                  {idx < FOOTER_LEGAL_LINKS.length - 1 && (
                    <span aria-hidden="true">&middot;</span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
