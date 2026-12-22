"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, HeartHandshake, Loader2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/components/AuthContext";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshAuth } = useAuth();
  const redirectTo = searchParams.get("redirect") || "/coupled/dashboard";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
        setSubmitting(false);
        return;
      }
      await refreshAuth();
      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("Network error while creating account.");
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-[460px] mx-auto bg-white rounded-2xl border border-[#ececec] shadow-[0_12px_40px_rgba(0,0,0,0.06)] p-6 sm:p-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef2f2] text-[#b91c1c] text-[12px] font-bold uppercase tracking-wider mb-3">
          <HeartHandshake className="w-3.5 h-3.5" />
          Join Qoupled Christian Matrimony
        </span>
        <h1 className="text-[28px] sm:text-[32px] font-extrabold text-[#191a18] leading-tight">
          Create your account
        </h1>
        <p className="text-[15px] text-[#666667] mt-1.5">
          Register once to build your verified matrimony profile and connect with faith-centered matches.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-5 p-3.5 rounded-lg bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[14px] font-medium"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} method="POST" action="/api/auth/signup" className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="full-name"
            className="text-[14px] font-semibold text-[#191a18]"
          >
            Full name <span className="text-[#b91c1c]" aria-hidden="true">*</span>
          </label>
          <input
            id="full-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder="e.g., Hannah Cherian"
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#c6c6c6] text-[16px] text-[#191a18] bg-white focus:border-[#b91c1c] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="signup-email"
            className="text-[14px] font-semibold text-[#191a18]"
          >
            Email address <span className="text-[#b91c1c]" aria-hidden="true">*</span>
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder="you@example.com"
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#c6c6c6] text-[16px] text-[#191a18] bg-white focus:border-[#b91c1c] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="new-password"
            className="text-[14px] font-semibold text-[#191a18]"
          >
            Password <span className="text-[#b91c1c]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <input
              id="new-password"
              name="new-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={6}
              enterKeyHint="done"
              required
              aria-describedby="password-help"
              placeholder="Choose a strong password"
              className="w-full min-h-[48px] pl-3.5 pr-12 py-2.5 rounded-lg border border-[#c6c6c6] text-[16px] text-[#191a18] bg-white focus:border-[#b91c1c] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-md text-[#666667] hover:text-[#191a18] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <span id="password-help" className="text-[12px] text-[#777779]">
            At least 6 characters. Next, you can create your matrimony profile.
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] mt-2 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[15px] font-bold tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Creating Account...
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-[14px] text-[#666667]">
        Already have an account?{" "}
        <Link
          href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-bold text-[#b91c1c] hover:underline"
        >
          Sign in here
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f7]">
      <Header />
      <main className="flex-1 py-12 sm:py-16 px-4">
        <Suspense
          fallback={
            <div className="max-w-[460px] mx-auto h-96 bg-white rounded-2xl border border-[#ececec] animate-pulse" />
          }
        >
          <RegisterFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
