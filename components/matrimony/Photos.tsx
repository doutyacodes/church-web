"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { usePreviewToast } from "../PreviewToastContext";
import { removePhoto, setMainPhoto } from "@/lib/matrimony/actions";
import type { Photo } from "@/lib/matrimony/types";
import { sendFile, shrinkImage } from "@/lib/matrimony/upload-client";
import { chipClass, h2Class, linkClass, panelClass, useRun } from "./ui";

/** Add up to three photos, choose the main one, or remove one. */
export function PhotoManager({ photos, max }: { photos: Photo[]; max: number }) {
  const router = useRouter();
  const { notify } = usePreviewToast();
  const { run, pending } = useRun();
  const [sending, setSending] = useState(0);
  const room = max - photos.length;

  const add = async (files: File[]) => {
    if (!files.length) return;
    if (files.length > room) notify(`You can have up to ${max} photos`, `Only the first ${room === 1 ? "one was" : `${room} were`} added.`);
    const chosen = files.slice(0, room);
    setSending(chosen.length);
    let added = 0;
    for (const file of chosen) {
      const result = await shrinkImage(file, 1600)
        .then((smaller) => sendFile("/api/matrimony/photos", smaller))
        .catch(() => ({ ok: false as const, error: "Please check your connection and try again." }));
      if (result.ok) added++;
      else notify(`${file.name} was not added`, result.error);
    }
    setSending(0);
    if (added) router.refresh();
    if (added === chosen.length && files.length <= room) notify(added === 1 ? "Photo added" : `${added} photos added`);
  };

  return (
    <section className={panelClass}>
      <h2 className={`${h2Class} mb-1`}>Photos</h2>
      <p className="mb-5 text-[15.5px] leading-[1.6]">{photos.length ? `Members see these on your profile. You can have up to ${max}.` : `Profiles with a photo are easier to trust. Add up to ${max}.`}</p>
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3">
        {photos.map((photo, i) => (
          <li key={photo.id}>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- already resized when it was uploaded */}
              <img src={photo.url} alt={`Your photo ${i + 1}`} className="aspect-[4/5] w-full rounded-lg bg-[#ece5d8] object-cover" />
              {photo.main && <span className={`${chipClass} absolute left-2 top-2 !bg-white`}>Main photo</span>}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4">
              {!photo.main && <button type="button" disabled={pending} className={linkClass} onClick={() => run(() => setMainPhoto(photo.id), () => notify("Main photo changed"))}>Make main<span className="sr-only"> photo {i + 1}</span></button>}
              <button type="button" disabled={pending} className={linkClass} onClick={() => run(() => removePhoto(photo.id), () => notify("Photo removed"))}>Remove<span className="sr-only"> photo {i + 1}</span></button>
            </div>
          </li>
        ))}
        {room > 0 && (
          <li>
            <label className={`flex aspect-[4/5] w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-[#bdb3a3] bg-[#f8f6f2] p-3 text-center transition-colors has-focus-visible:border-[#7d1422] ${sending ? "cursor-wait opacity-60" : "cursor-pointer hover:border-[#7d1422]"}`}>
              <span className="text-[16px] font-bold text-[#7d1422]">{sending ? "Uploading…" : photos.length ? "Add another" : "Add photos"}</span>
              <span className="text-[14px] text-[#6a655e]">JPG, PNG or WebP</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={sending > 0} className="sr-only" onChange={(e) => { const files = [...(e.target.files ?? [])]; e.target.value = ""; add(files); }} />
            </label>
          </li>
        )}
      </ul>
      <p role="status" className="sr-only">{sending ? "Uploading photos" : ""}</p>
    </section>
  );
}
