"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ECCLESIASTICAL_GALLERY,
  GALLERY_CATEGORIES,
  GalleryCategory,
  JACOBITE_VIDEOS,
  SACRED_MEDIA_PORTALS,
} from "@/lib/jacobite-media";

export function JacobiteMediaHub() {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false);

  const [activeGalleryCategory, setActiveGalleryCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxDialogRef = useRef<HTMLDialogElement | null>(null);

  const selectedVideo = JACOBITE_VIDEOS[selectedVideoIndex] ?? JACOBITE_VIDEOS[0];

  const handleStepVideo = (delta: number) => {
    setSelectedVideoIndex(
      (prev) => (prev + delta + JACOBITE_VIDEOS.length) % JACOBITE_VIDEOS.length
    );
  };

  const filteredGallery = useMemo(() => {
    return ECCLESIASTICAL_GALLERY.filter((photo) => {
      return (
        activeGalleryCategory === "All" ||
        photo.category === activeGalleryCategory
      );
    });
  }, [activeGalleryCategory]);

  const openLightboxAt = (index: number) => {
    setLightboxIndex(index);
    const dialog = lightboxDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = lightboxDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setLightboxIndex(null);
  };

  const activeLightboxPhoto =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  useEffect(() => {
    const dialog = lightboxDialogRef.current;
    if (!dialog) return;

    const handleClose = () => setLightboxIndex(null);
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null || filteredGallery.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % filteredGallery.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const useBentoShowcase = filteredGallery.length >= 3;
  const leadPhoto = useBentoShowcase ? filteredGallery[0] : null;
  const sidePhotos = useBentoShowcase ? filteredGallery.slice(1, 3) : [];
  const remainingGallery = useBentoShowcase
    ? filteredGallery.slice(3)
    : filteredGallery;

  const flagshipPortals = SACRED_MEDIA_PORTALS.slice(0, 2);
  const companionPortals = SACRED_MEDIA_PORTALS.slice(2);

  return (
    <div className="bg-white text-[#181716]">
      {/* 1. Full-Width Editorial Hero Banner */}
      <section className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-end bg-[#141312] text-white overflow-clip">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jacobite/gallery-2.jpg"
            alt="Episcopal consecration and liturgical worship filmed inside the Syriac Orthodox sanctuary"
            className="block w-full h-full object-cover object-[50%_26%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-[#121110]/62 to-[#121110]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121110]/80 via-[#121110]/35 to-transparent" />
        </div>

        <div className="relative z-10 jsc-container pt-24 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-[780px] space-y-5">
            <h1 className="text-[42px] sm:text-[58px] lg:text-[66px] font-bold tracking-[-0.025em] leading-[1.05] text-white">
              Media, Worship &amp; Living Heritage.
            </h1>
            <p className="text-[16.5px] sm:text-[19px] leading-[1.6] text-white/90 max-w-[620px]">
              Explore archival photography from the Holy See of Antioch and Malankara, official Church portals and Scripture resources, and broadcasts from Malankara Vision.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#ecclesiastical-gallery"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14.5px] font-bold transition-colors"
              >
                Explore Photo Gallery
              </a>
              <a
                href="#official-portals"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/35 text-white text-[14.5px] font-semibold transition-colors"
              >
                Official Media Links
              </a>
              <a
                href="#featured-player"
                className="inline-flex items-center justify-center px-4 py-3.5 text-white/90 hover:text-white text-[14.5px] font-semibold underline-offset-4 hover:underline transition-colors"
              >
                Watch Broadcasts
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Top Showcase: Modern Bento Ecclesiastical Photo Gallery */}
      <section
        id="ecclesiastical-gallery"
        className="scroll-mt-24 bg-white py-12 sm:py-16 border-b border-[#e5dfd5]"
      >
        <div className="jsc-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-[660px]">
              <h2 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] text-[#181716] leading-tight">
                Ecclesiastical Photo Gallery
              </h2>
              <p className="text-[15.5px] text-[#55524d]">
                Moments of worship, Episcopal Synod gatherings, and faithful devotion. Click any photograph to open full view.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const selected = activeGalleryCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveGalleryCategory(category)}
                    className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#7d1422] text-white"
                        : "bg-[#f4f0e8] text-[#181716] hover:bg-[#e8e1d4]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            {useBentoShowcase && leadPhoto && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <article className="lg:col-span-7 flex">
                  <button
                    type="button"
                    onClick={() => openLightboxAt(0)}
                    className="relative w-full rounded-2xl overflow-clip bg-[#141312] group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7d1422] min-h-[300px] lg:min-h-[440px]"
                    aria-label={`Open photograph: ${leadPhoto.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={leadPhoto.src}
                      alt={leadPhoto.alt}
                      className="block w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-1.5">
                      <h3 className="text-[22px] sm:text-[26px] font-bold text-white leading-snug">
                        {leadPhoto.title}
                      </h3>
                      <p className="text-[14px] text-white/85 line-clamp-2 max-w-[520px]">
                        {leadPhoto.caption}
                      </p>
                    </div>
                  </button>
                </article>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                  {sidePhotos.map((photo, offsetIdx) => (
                    <article key={photo.id} className="flex">
                      <button
                        type="button"
                        onClick={() => openLightboxAt(offsetIdx + 1)}
                        className="relative w-full rounded-2xl overflow-clip bg-[#141312] group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7d1422] aspect-[16/10] lg:aspect-auto lg:min-h-[210px]"
                        aria-label={`Open photograph: ${photo.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="block w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <h3 className="text-[18px] font-bold text-white leading-snug">
                            {photo.title}
                          </h3>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {remainingGallery.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {remainingGallery.map((photo, idx) => {
                  const realIndex = useBentoShowcase ? idx + 3 : idx;
                  return (
                    <article
                      key={photo.id}
                      className="rounded-2xl bg-[#faf9f6] border border-[#eae3d7] hover:border-[#7d1422] overflow-clip transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => openLightboxAt(realIndex)}
                        className="block w-full text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7d1422]"
                        aria-label={`Open photograph: ${photo.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="block w-full aspect-[16/10] object-cover object-top bg-[#141312] transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="p-5 space-y-1.5">
                          <h3 className="text-[17px] font-bold text-[#181716] group-hover:text-[#7d1422] transition-colors">
                            {photo.title}
                          </h3>
                          <p className="text-[13.5px] text-[#55524d] leading-relaxed line-clamp-2">
                            {photo.caption}
                          </p>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Middle Band: Official Channels, Scripture & Media Portals */}
      <section
        id="official-portals"
        className="scroll-mt-24 bg-[#f8f6f2] py-14 sm:py-20 border-b border-[#e5dfd5]"
      >
        <div className="jsc-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-[680px] space-y-2">
              <h2 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] text-[#181716] leading-tight">
                Official Channels, Scripture &amp; Saints
              </h2>
              <p className="text-[15.5px] text-[#55524d]">
                Verified digital media networks, Sacred Scripture, and hagiography archives linked by the Jacobite Syriac Orthodox Church.
              </p>
            </div>
            <Link
              href="/churches"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white border border-[#ddd5c8] hover:border-[#7d1422] text-[#181716] hover:text-[#7d1422] text-[13.5px] font-semibold transition-colors shrink-0"
            >
              Browse Churches
            </Link>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flagshipPortals.map((portal) => (
                <article
                  key={portal.id}
                  className="rounded-2xl bg-white border border-[#e5dfd5] hover:border-[#7d1422] shadow-[0_2px_12px_rgba(24,23,22,0.04)] overflow-clip grid grid-cols-1 sm:grid-cols-12 items-stretch transition-all"
                >
                  <div className="sm:col-span-5 bg-[#141312]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={portal.image}
                      alt={portal.title}
                      loading="lazy"
                      className="block w-full h-full aspect-[16/10] sm:aspect-auto object-cover object-center"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 min-w-0">
                    <div className="space-y-2">
                      <h3 className="text-[19px] font-bold text-[#181716] leading-snug">
                        {portal.title}
                      </h3>
                      <p className="text-[14px] text-[#55524d] leading-relaxed">
                        {portal.description}
                      </p>
                    </div>
                    <footer>
                      {portal.external ? (
                        <a
                          href={portal.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[13px] font-semibold transition-colors"
                        >
                          {portal.actionLabel}
                        </a>
                      ) : (
                        <Link
                          href={portal.href}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[13px] font-semibold transition-colors"
                        >
                          {portal.actionLabel}
                        </Link>
                      )}
                    </footer>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {companionPortals.map((portal) => (
                <article
                  key={portal.id}
                  className="rounded-2xl bg-white border border-[#e5dfd5] hover:border-[#7d1422] shadow-[0_1px_6px_rgba(24,23,22,0.03)] p-5 flex flex-col justify-between gap-5 transition-all"
                >
                  <div className="space-y-4">
                    <div className="rounded-xl overflow-clip bg-[#141312]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={portal.image}
                        alt={portal.title}
                        loading="lazy"
                        className="block w-full aspect-[16/9] object-cover object-center"
                      />
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <h3 className="text-[18px] font-bold text-[#181716] leading-snug">
                        {portal.title}
                      </h3>
                      <p className="text-[14px] text-[#55524d] leading-relaxed">
                        {portal.description}
                      </p>
                    </div>
                  </div>

                  <footer className="pt-3 border-t border-[#f0eae0] flex items-center justify-between gap-2">
                    <span className="text-[12.5px] text-[#78726a]">
                      {portal.kind}
                    </span>
                    {portal.external ? (
                      <a
                        href={portal.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] font-bold text-[#7d1422] hover:underline shrink-0"
                      >
                        {portal.actionLabel}
                      </a>
                    ) : (
                      <Link
                        href={portal.href}
                        className="text-[13.5px] font-bold text-[#7d1422] hover:underline shrink-0"
                      >
                        {portal.actionLabel}
                      </Link>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Single Curated Broadcast Theater */}
      <section
        id="featured-player"
        className="scroll-mt-24 relative z-0 isolate bg-[#141312] text-white py-16 sm:py-24"
      >
        <div className="jsc-container space-y-10">
          <div className="max-w-[680px] space-y-2.5">
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.02em] text-white leading-tight">
              Featured Worship &amp; Broadcasts
            </h2>
            <p className="text-[16px] text-white/75">
              Watch selected liturgical services and chants here, or visit our official YouTube channels for full archives.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Left 7 Columns: Widescreen Player + Media Switcher Strip Directly Underneath */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative z-0 isolate transform-gpu aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                {isPlayerLoaded ? (
                  <iframe
                    key={selectedVideo.youtubeId}
                    title={selectedVideo.title}
                    src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="block w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlayerLoaded(true)}
                    className="relative w-full h-full block group text-left cursor-pointer"
                    aria-label={`Play ${selectedVideo.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedVideo.thumbnail}
                      alt={selectedVideo.title}
                      className="block w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <span className="inline-flex items-center gap-3 px-6 py-3.5 rounded-md bg-[#7d1422] group-hover:bg-[#5b0d17] text-white text-[15px] font-bold shadow-xl transition-colors">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        Play Broadcast
                      </span>
                    </div>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-[13.5px] font-medium text-white/70">
                    Video {selectedVideoIndex + 1} of {JACOBITE_VIDEOS.length}
                  </span>
                  <div
                    className="flex items-center gap-1.5"
                    role="group"
                    aria-label="Broadcast indicator"
                  >
                    {JACOBITE_VIDEOS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedVideoIndex(idx)}
                        aria-label={`Select broadcast ${idx + 1}: ${item.title}`}
                        aria-pressed={idx === selectedVideoIndex}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === selectedVideoIndex
                            ? "w-6 bg-white"
                            : "w-2 bg-white/30 hover:bg-white/55"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStepVideo(-1)}
                    className="px-4 py-2 rounded-md border border-white/25 hover:bg-white/10 text-white text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepVideo(1)}
                    className="px-4 py-2 rounded-md border border-white/25 hover:bg-white/10 text-white text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Spacious Unboxed Editorial Info + Official YouTube Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 min-w-0 lg:py-1">
              <div className="space-y-4">
                <p className="text-[13.5px] font-medium text-white/60">
                  {selectedVideo.channel} &bull; {selectedVideo.category}
                </p>
                <h3 className="text-[26px] sm:text-[32px] font-bold text-white leading-[1.18] tracking-[-0.015em]">
                  {selectedVideo.title}
                </h3>
                <p className="text-[15.5px] leading-[1.68] text-white/80">
                  {selectedVideo.subtitle}
                </p>
                <div className="pt-2">
                  <a
                    href={selectedVideo.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-white hover:bg-[#f2ede4] text-[#181716] text-[14px] font-bold transition-colors whitespace-nowrap"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15 space-y-4">
                <p className="text-[14px] leading-[1.6] text-white/75">
                  More liturgies, feast broadcasts, and church programs are available on our official YouTube channels:
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.youtube.com/@MalankaraVision1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                  >
                    Malankara Vision Channel
                  </a>
                  <a
                    href="https://www.youtube.com/@JSCNewsOfficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-white/25 hover:bg-white/10 text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                  >
                    JSC News Channel
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={lightboxDialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="jsc-dialog m-auto w-[min(94vw,1020px)] max-h-[92dvh] rounded-2xl bg-[#181716] text-white border border-white/15 p-0 shadow-2xl overflow-clip"
      >
        {activeLightboxPhoto && (
          <div className="flex flex-col max-h-[92dvh]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 gap-4">
              <div className="min-w-0">
                <h1
                  id="lightbox-title"
                  className="text-[18px] sm:text-[20px] font-bold text-white truncate"
                >
                  {activeLightboxPhoto.title}
                </h1>
                <p className="text-[12.5px] text-white/60">
                  {activeLightboxPhoto.category} &bull;{" "}
                  {(lightboxIndex ?? 0) + 1} of {filteredGallery.length}
                </p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>

            <div className="flex-1 bg-[#0f0e0d] flex items-center justify-center p-4 overflow-clip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                className="block max-w-full max-h-[62dvh] w-auto h-auto object-contain rounded-lg"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-white/10 bg-[#181716]">
              <p className="text-[14.5px] text-white/80 leading-relaxed">
                {activeLightboxPhoto.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + filteredGallery.length) %
                          filteredGallery.length
                    )
                  }
                  className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % filteredGallery.length
                    )
                  }
                  className="px-4 py-2 rounded-full bg-[#7d1422] hover:bg-[#5b0d17] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
