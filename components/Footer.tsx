"use client";

import React from "react";
import Link from "next/link";
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_NAV_LINKS,
  RELATED_CONTENT_LINKS,
} from "@/lib/homepage";
import { SocialCircleIcon } from "./Icons";
import { usePreviewToast } from "./PreviewToastContext";

const SOCIAL_PLATFORMS: {
  id: "facebook" | "instagram" | "tiktok" | "youtube" | "linkedin";
  label: string;
  href: string;
}[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/life.church" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/life.church" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@lifechurch" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/user/LifeChurchtv" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/lifechurch/" },
];

export function Footer() {
  const { notify } = usePreviewToast();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    href: string
  ) => {
    if (href.startsWith("/") || href.startsWith("http")) {
      return;
    }
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "auto" });
      return;
    }
    e.preventDefault();
    notify(label, "Preview mode — this footer link will route in the full site.");
  };

  return (
    <footer className="bg-white w-full text-[#404041] border-t border-[#ececec]">
      <div className="lc-container py-8">
        {/* Top Two-Column Wrapper on Desktop, Centered Stack on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-center lg:text-left items-start">
          {/* Left Column: Attendance, Legal, Copyright */}
          <div className="text-[14px] leading-[1.5] tracking-[-0.13px] space-y-3">
            <p>
              Attend{" "}
              <Link
                href="/#online"
                className="text-[#1ba9d5] hover:underline"
              >
                Life.Church Online
              </Link>{" "}
              or a{" "}
              <Link
                href="/locations"
                className="text-[#1ba9d5] hover:underline"
              >
                Life.Church location
              </Link>
              .
            </p>

            <p className="flex flex-wrap justify-center lg:justify-start items-center gap-x-1.5 gap-y-1">
              {FOOTER_LEGAL_LINKS.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.label, item.href)}
                    className="text-[#1ba9d5] hover:underline"
                  >
                    {item.label}
                  </a>
                  {idx < FOOTER_LEGAL_LINKS.length - 1 && (
                    <span aria-hidden="true" className="text-[#404041]">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>

            <p className="text-[#404041]">
              © 2026 Life.Church. All rights reserved.
            </p>
          </div>

          {/* Right Column: Page Nav Links + Social Icons */}
          <div className="flex flex-col items-center lg:items-end justify-start">
            <nav
              aria-label="Footer navigation"
              className="hidden sm:flex flex-wrap items-center justify-center lg:justify-end gap-x-4 gap-y-2 mb-3"
            >
              {FOOTER_NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleLinkClick(e, link.label, link.href)}
                  className="text-[14px] font-normal text-[#1ba9d5] hover:underline whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-center lg:justify-end gap-[14px] pt-[6px]">
              {SOCIAL_PLATFORMS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Life.Church on ${social.label}`}
                >
                  <SocialCircleIcon platform={social.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Centered Related Content Row */}
        <div className="mt-6 pt-5 border-t border-[#ececec] pb-2 text-center text-[14px] leading-[1.5] tracking-[-0.13px]">
          <span className="text-[#404041] mr-3 inline-block">
            Related Content:
          </span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {RELATED_CONTENT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={(e) => handleLinkClick(e, item.label, item.href)}
                className="text-[#1ba9d5] hover:underline"
              >
                {item.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
