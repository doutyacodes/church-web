"use client";

import React, { useState } from "react";
export interface FormField {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

interface PageFormProps {
  fields: FormField[];
  submitLabel: string;
  successTitle: string;
}

const inputClass =
  "w-full rounded-[8px] border border-[#c6c6c6] bg-white px-4 py-3 text-[16px] text-[#404041] transition-shadow focus:border-[#009ecc] focus:outline-none focus:shadow-[0_0_0_3px_rgba(0,158,204,0.2)]";

export function PageForm({ fields, submitLabel, successTitle }: PageFormProps) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-[8px] bg-[#f6f6f6] p-6 text-center"
      >
        <h3 className="text-[24px] font-bold text-[#191a18] mb-2">
          {successTitle}
        </h3>
        <p className="text-[18px] text-[#404041]">
          Thanks! This is a preview, so nothing was sent yet.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-4 text-[#009ecc] font-semibold hover:underline cursor-pointer"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4 text-left"
    >
      {fields.map((f) => {
        const id = `field-${f.name}`;
        return (
          <div key={f.name}>
            <label
              htmlFor={id}
              className="block text-[14px] font-semibold text-[#2d2d2e] mb-1.5"
            >
              {f.label}
            </label>
            {f.type === "textarea" ? (
              <textarea
                id={id}
                name={f.name}
                required={f.required}
                rows={5}
                placeholder={f.placeholder}
                className={inputClass}
              />
            ) : f.type === "select" ? (
              <select
                id={id}
                name={f.name}
                required={f.required}
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select…
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                placeholder={f.placeholder}
                className={inputClass}
              />
            )}
          </div>
        );
      })}
      <button
        type="submit"
        className="lc-btn-primary-light inline-flex items-center justify-center text-[16px] min-h-[44px] px-8 py-[10px] w-full sm:w-auto cursor-pointer"
      >
        {submitLabel}
      </button>
    </form>
  );
}
