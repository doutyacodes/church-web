"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { ImageCropperModal } from "./ImageCropperModal";

interface ImageUploaderFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspectRatio?: number;
  helperText?: string;
}

export function ImageUploaderField({
  label,
  value,
  onChange,
  aspectRatio = 4 / 5,
  helperText = "Upload JPG/PNG/WebP. Images are cropped and stored on cPanel.",
}: ImageUploaderFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [draftSrc, setDraftSrc] = useState("");
  const [fileError, setFileError] = useState("");

  function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setDraftSrc(String(reader.result || ""));
      setModalOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-semibold text-[#191a18]">{label}</span>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#b91c1c] hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        )}
      </div>

      {value ? (
        <div className="relative rounded-xl border border-[#dad8d6] overflow-hidden bg-[#f7f7f7] p-3 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className="w-24 h-28 object-cover rounded-lg border border-[#e5e5e5] shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-[12px] text-[#666667] truncate">{value}</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#404041] text-[12px] font-bold text-[#191a18] hover:bg-[#191a18] hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Change & Re-Crop
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-8 px-4 rounded-xl border-2 border-dashed border-[#c6c6c6] hover:border-[#b91c1c] bg-[#fafafa] hover:bg-[#fef2f2]/40 transition-colors flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
        >
          <span className="w-11 h-11 rounded-full bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center">
            <ImagePlus className="w-5 h-5" />
          </span>
          <span className="text-[14px] font-semibold text-[#191a18]">
            Choose Photo to Crop & Upload
          </span>
          <span className="text-[12px] text-[#777779]">{helperText}</span>
        </button>
      )}

      {fileError && (
        <p className="text-[12px] text-[#b91c1c] font-medium">{fileError}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelected}
        className="sr-only"
        aria-label={label}
      />

      <ImageCropperModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        imageSrc={draftSrc}
        aspectRatio={aspectRatio}
        title={`Crop ${label}`}
        onUploadSuccess={(uploadedUrl) => onChange(uploadedUrl)}
      />
    </div>
  );
}
