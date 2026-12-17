"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface PreviewToastContextValue {
  notify: (label: string, detail?: string) => void;
}

const PreviewToastContext = createContext<PreviewToastContextValue | null>(null);

export function usePreviewToast() {
  const ctx = useContext(PreviewToastContext);
  if (!ctx) {
    return {
      notify: () => {},
    };
  }
  return ctx;
}

export function PreviewToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toast, setToast] = useState<{
    id: number;
    label: string;
    detail?: string;
  } | null>(null);

  const notify = useCallback((label: string, detail?: string) => {
    const id = Date.now();
    setToast({ id, label, detail });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  return (
    <PreviewToastContext.Provider value={{ notify }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[10000] max-w-sm rounded-lg bg-[#191a18] text-white px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-white/20 flex items-start gap-3"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00a8d8]"
          />
          <div className="text-sm leading-snug">
            <p className="font-semibold">{toast.label}</p>
            {toast.detail && (
              <p className="text-xs text-[#c6c6c6] mt-0.5">{toast.detail}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-2 text-[#9f9fa0] hover:text-white text-base leading-none cursor-pointer"
          >
            ×
          </button>
        </div>
      )}
    </PreviewToastContext.Provider>
  );
}
