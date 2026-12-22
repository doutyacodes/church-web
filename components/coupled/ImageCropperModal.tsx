"use client";

import React, { useRef, useState } from "react";
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  type Crop,
  type PixelCrop,
} from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Check, Loader2, X } from "lucide-react";

interface ImageCropperModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  aspectRatio?: number;
  title?: string;
  onUploadSuccess: (uploadedUrl: string, filePath: string) => void;
}

export function ImageCropperModal({
  isOpen,
  onClose,
  imageSrc,
  aspectRatio = 4 / 5,
  title = "Crop Matrimony Photo",
  onUploadSuccess,
}: ImageCropperModalProps) {
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  function handleClose() {
    setError("");
    setUploading(false);
    onClose();
  }

  if (!isOpen) return null;

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    const { width, height } = e.currentTarget;
    const initialCrop = centerCrop(
      makeAspectCrop(
        {
          unit: "%",
          width: 85,
        },
        aspectRatio,
        width,
        height
      ),
      width,
      height
    );
    setCrop(initialCrop);
  }

  async function generateCroppedBlob(): Promise<Blob | null> {
    if (!imgRef.current || !completedCrop || completedCrop.width === 0) {
      return null;
    }

    const image = imgRef.current;
    const canvas = document.createElement("canvas");
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const targetWidth = Math.max(200, Math.round(completedCrop.width * scaleX));
    const targetHeight = Math.max(200, Math.round(completedCrop.height * scaleY));

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      targetWidth,
      targetHeight
    );

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          resolve(blob);
        },
        "image/jpeg",
        0.9
      );
    });
  }

  async function handleConfirmCrop() {
    setError("");
    setUploading(true);
    try {
      const blob = await generateCroppedBlob();
      if (!blob) {
        setError("Please select a crop region first.");
        setUploading(false);
        return;
      }

      const formData = new FormData();
      formData.append("file", blob, `qoupled-${Date.now()}.jpg`);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload failed");
      }

      onUploadSuccess(data.url, data.filePath);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload cropped image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cropper-modal-title"
    >
      <div className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#e5e5e5] flex flex-col max-h-[92vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ececec]">
          <div>
            <h2
              id="cropper-modal-title"
              className="text-[18px] font-bold text-[#191a18]"
            >
              {title}
            </h2>
            <p className="text-[12px] text-[#777779]">
              Drag handles to frame the photo before uploading to cPanel storage.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close image cropper"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#666667] hover:bg-[#f6f6f6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-auto flex-1 flex flex-col items-center justify-center bg-[#f7f7f7]">
          {error && (
            <div
              role="alert"
              className="w-full mb-3 p-3 rounded-lg bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[13px]"
            >
              {error}
            </div>
          )}

          {imageSrc && (
            <div className="max-w-full flex justify-center">
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(pixelCrop) => setCompletedCrop(pixelCrop)}
                aspect={aspectRatio}
                className="max-h-[58vh]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="Crop preview"
                  onLoad={onImageLoad}
                  className="max-h-[58vh] object-contain"
                />
              </ReactCrop>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-[#ececec] bg-white">
          <button
            type="button"
            onClick={handleClose}
            disabled={uploading}
            className="px-5 py-2.5 rounded-full border border-[#c6c6c6] text-[13px] font-semibold text-[#404041] hover:bg-[#f6f6f6] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmCrop}
            disabled={uploading || !completedCrop?.width}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[13px] font-bold disabled:opacity-50 cursor-pointer transition-colors"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Crop & Upload
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
