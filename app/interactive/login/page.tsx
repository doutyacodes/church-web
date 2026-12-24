"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = params.get("next") || "/interactive";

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
        body: JSON.stringify({ email, password, kind: "user" }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { role?: string };
      };
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
      } else if (data.user?.role === "admin") {
        // Admins use the dedicated standalone admin dashboard
        await fetch("/api/interactive/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, kind: "admin" }),
        });
        await fetch("/api/interactive/auth/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind: "user" }),
        });
        router.push("/interactive/admin");
        router.refresh();
      } else {
        router.push(nextPath.startsWith("/") ? nextPath : "/interactive");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[460px] rounded-xl border border-[#e3dcd0] bg-white p-7 sm:p-9">
      <h1 className="text-[28px] font-bold leading-[1.15] text-[#181716]">
        Interactive Sign In
      </h1>
      <p className="mt-2 text-[14.5px] text-[#55524d]">
        Sign in to track your points, complete challenges, and manage activity
        registrations.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error && (
          <p className="rounded-md border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-2.5 text-[13.5px] text-[#7d1422]">
            {error}
          </p>
        )}
        <div>
          <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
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
            className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-md bg-[#7d1422] px-6 text-[15px] font-bold text-white hover:bg-[#5f0f19] disabled:opacity-60"
        >
          {busy ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-[14px] text-[#55524d]">
        New to Interactive?{" "}
        <Link
          href="/interactive/register"
          className="font-semibold text-[#7d1422] underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function InteractiveLoginPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2] py-14 sm:py-20">
        <div className="jsc-container">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
