"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InteractiveAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/interactive/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, kind: "admin" }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid admin credentials.");
      } else {
        router.push("/interactive/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#181716] px-4 py-12">
      <div className="w-full max-w-[430px] rounded-2xl border border-[#2f2c29] bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-3 border-b border-[#ece7de] pb-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jacobite/jschurch.png"
            alt="Jacobite Syriac Orthodox Church"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <div>
            <p className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-[#181716]">
              Interactive Admin
            </p>
            <p className="text-[12px] text-[#6a655e]">
              Dedicated Management Portal
            </p>
          </div>
        </div>

        <h1 className="mt-6 text-[24px] font-bold text-[#181716]">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-[14px] text-[#55524d]">
          Manage hero slides, activities, Kids &amp; Youth challenges, and
          member points.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="rounded-lg border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-2.5 text-[13.5px] text-[#7d1422]">
              {error}
            </p>
          )}
          <div>
            <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#7d1422] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#5f0f19] disabled:opacity-60"
          >
            {busy ? "Signing in..." : "Sign In to Admin Panel"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#ece7de] pt-4 text-center">
          <Link
            href="/interactive"
            className="text-[13.5px] font-semibold text-[#55524d] hover:text-[#7d1422]"
          >
            Go to Interactive Site
          </Link>
        </div>
      </div>
    </div>
  );
}
