"use client";

import React from "react";
import Image from "next/image";
import { NEXT_STEP_CARDS } from "@/lib/homepage";
import {
  ChristmasBannerGraphic,
  ExternalLinkSvg,
  LcMarkSvg,
  LifeGroupCircleIcon,
  NewHereCircleIcon,
  PrayerHandsCircleIcon,
} from "./Icons";
import { usePreviewToast } from "./PreviewToastContext";

export function HomeSections() {
  const { notify } = usePreviewToast();

  const handleActionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    detail: string,
    scrollTargetId?: string
  ) => {
    const href = e.currentTarget.getAttribute("href") ?? "";
    if (!href.startsWith("#")) return;
    e.preventDefault();
    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        target.scrollIntoView({ behavior: "auto" });
        return;
      }
    }
    notify(label, detail);
  };

  return (
    <>
      {/* 2. Christmas Banner (#hero) */}
      <section
        id="hero"
        aria-label="Christmas at Life.Church"
        className="relative overflow-hidden w-full mt-6"
        style={{ backgroundColor: "#7e0e18" }}
      >
        <Image
          src="/images/red-velvet-bg.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          unoptimized
        className="object-cover object-bottom pointer-events-none select-none opacity-90"
        />
        {/* Crimson diagonal fold highlight matching Christmas banner */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(125deg, rgba(124, 14, 24, 0.55) 0%, rgba(182, 22, 34, 0.35) 48%, rgba(76, 8, 14, 0.60) 100%)",
          }}
        />

        <div className="relative z-10 lc-container py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 sm:gap-9">
            <div className="flex justify-center">
              <ChristmasBannerGraphic className="w-[265px] h-auto" />
            </div>

            <div className="text-white">
              <p className="text-[20px] font-normal leading-[1.43] mb-5">
                Learn more about what you can expect during Christmas services
                at Life.Church.
              </p>
              <a
                href="/christmas"
                onClick={(e) =>
                  handleActionClick(
                    e,
                    "Christmas Service Times",
                    "Service times directory will be added with Locations subpages."
                  )
                }
                className="lc-btn-primary-dark inline-flex items-center justify-center text-[16px] min-h-[40px] px-8 py-[10px] w-full sm:w-auto"
              >
                See Service Times
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Life.Church Online */}
      <section
        id="online"
        aria-label="Life.Church Online"
        className="relative overflow-hidden w-full mt-6 bg-[#121212]"
      >
        <Image
          src="/images/online-livingroom.jpg"
          alt="Viewer sitting on a living room sofa watching a streaming screen in a dimly lit room"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.62) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[632px] mx-auto px-4 py-14 sm:py-24 text-center text-white">
          <div className="inline-flex items-center justify-center gap-3 mb-5">
            <LcMarkSvg className="w-[54px] h-[33px]" color="#ffffff" />
            <span className="text-[32px] sm:text-[36px] font-light tracking-tight leading-none">
              Online
            </span>
          </div>

          <h2 className="text-[24px] sm:text-[32px] font-bold leading-[1.2] mb-4">
            Life.Church—Anywhere, Anytime.
          </h2>

          <p className="text-[20px] font-normal leading-[1.5] text-white/95 mb-7">
            With over 130 services every week on multiple platforms, you can
            find a time that fits your life and attend from any device,
            anytime, anywhere.
          </p>

          <a
            href="#attend-online"
            onClick={(e) =>
              handleActionClick(
                e,
                "Attend Life.Church Online",
                "Live streaming portal opens in the Church Online experience."
              )
            }
            className="lc-btn-primary-dark inline-flex items-center justify-center gap-2.5 text-[16px] min-h-[40px] px-8 py-[10px] w-full sm:w-auto"
          >
            <LcMarkSvg className="w-5 h-3.5 shrink-0" color="#000000" />
            <span>Attend Life.Church Online</span>
          </a>
        </div>
      </section>

      {/* 4 & 5. Find Your Next Step + 3 Action Cards */}
      <section
        id="next-step"
        aria-labelledby="next-step-heading"
        className="bg-white w-full pt-12 pb-14 sm:pt-14 sm:pb-16"
      >
        <div className="max-w-[632px] mx-auto px-4 text-center mb-9">
          <h2
            id="next-step-heading"
            className="text-[24px] sm:text-[32px] font-bold leading-[1.2] text-[#191a18] mb-3"
          >
            Find Your Next Step
          </h2>
          <p className="text-[20px] font-normal leading-[1.45] text-[#404041]">
            Whether you know exactly what God is calling you to do or need a
            little help knowing where He’s leading you, we’re here for you.
          </p>
        </div>

        <div className="lc-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {NEXT_STEP_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) =>
                  handleActionClick(
                    e,
                    card.title,
                    "Interactive next-step forms will be wired in the next phase.",
                    undefined
                  )
                }
                className="lc-action-card flex items-center p-3 min-h-[124px] text-left group"
              >
                <div className="mr-3 shrink-0">
                  {card.id === "prayer" && <PrayerHandsCircleIcon />}
                  {card.id === "lifegroup" && <LifeGroupCircleIcon />}
                  {card.id === "new" && <NewHereCircleIcon />}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[20px] font-bold leading-none text-black mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[1.25] text-[#404041]">
                    {card.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. New to Life.Church? (#newtolc) */}
      <section
        id="newtolc"
        aria-labelledby="new-here-heading"
        className="relative overflow-hidden w-full bg-[#191a18]"
      >
        <Image
          src="/images/new-here-auditorium.jpg"
          alt="Speaker addressing an attentive crowd inside a dark auditorium"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.10) 100%)",
          }}
        />

        <div className="relative z-10 lc-container py-14 sm:py-20 text-white">
         <div className="max-w-[520px] mx-auto sm:mx-0 text-center sm:text-left">
          <h2
            id="new-here-heading"
            className="text-[24px] sm:text-[32px] font-bold leading-[1.2] mb-4"
          >
            New to Life.Church?
          </h2>

          <p className="text-[20px] font-normal leading-[1.5] text-white/95 mb-7">
            Here you’ll find a safe place to explore your beliefs and connect
            with others. Wherever you are in life, you’re welcome here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4">
            <a
              href="/who-we-are"
              onClick={(e) =>
                handleActionClick(
                  e,
                  "Learn More About Us",
                  "Who We Are subpage will be built in the next phase."
                )
              }
              className="lc-btn-primary-dark inline-flex items-center justify-center text-[16px] min-h-[40px] px-8 py-[10px] w-full sm:w-auto"
            >
              Learn More About Us
            </a>

            <a
              href="#online"
              onClick={(e) =>
                handleActionClick(
                  e,
                  "Attend Life.Church Online",
                  "Scrolling to Life.Church Online section.",
                  "online"
                )
              }
              className="lc-btn-secondary-dark inline-flex items-center justify-center gap-2 text-[16px] min-h-[40px] px-8 py-[10px] w-full sm:w-auto"
            >
              <span>Attend Life.Church Online</span>
              <ExternalLinkSvg className="w-4 h-4 shrink-0" />
            </a>
          </div>
         </div>
        </div>
      </section>

      {/* Two 16px white spacers before Open Network strip */}
      <div aria-hidden="true" className="h-8 bg-white w-full" />

      {/* 7. Open Network Banner (#open) */}
      <section
        id="open"
        aria-label="Life.Church Open Network"
        className="w-full bg-[#f6f6f6]"
      >
        <div className="lc-container py-6 sm:pt-6 sm:pb-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8 text-center lg:text-left">
            <p className="text-[20px] font-normal leading-[1.45] text-[#404041]">
              Get free resources for your church through Life.Church Open
              Network.
            </p>
            <a
              href="https://open.life.church"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleActionClick(
                  e,
                  "Life.Church Open Network",
                  "Open Network resources portal will be linked in the next phase."
                )
              }
              className="lc-btn-primary-light inline-flex items-center justify-center text-[14px] min-h-[32px] px-8 py-[7px] w-full sm:w-auto whitespace-nowrap shrink-0"
            >
              Explore Open Network
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
