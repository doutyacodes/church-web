"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { resolveAgeGroup } from "@/lib/interactive/constants";

export default function InteractiveRegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [parish, setParish] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const ageGroupPreview = useMemo(() => {
    if (!dob) return null;
    return resolveAgeGroup(dob) === "kids"
      ? "Kids (under 13)"
      : "Youth (13 and above)";
  }, [dob]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/interactive/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, dob, parish, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
      } else {
        router.push("/interactive");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2] py-14 sm:py-20">
        <div className="jsc-container">
          <div className="mx-auto w-full max-w-[520px] rounded-xl border border-[#e3dcd0] bg-white p-7 sm:p-9">
            <h1 className="text-[28px] font-bold leading-[1.15] text-[#181716]">
              Create Interactive Account
            </h1>
            <p className="mt-2 text-[14.5px] text-[#55524d]">
              Your birth date places you automatically into the Kids or Youth
              challenge group.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <p className="rounded-md border border-[#f0c7cc] bg-[#fdf2f3] px-4 py-2.5 text-[13.5px] text-[#7d1422]">
                  {error}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
                  />
                </div>
              </div>

              {ageGroupPreview && (
                <p className="rounded-md border border-[#e3dcd0] bg-[#f8f6f2] px-4 py-2 text-[13.5px] text-[#3a3835]">
                  Assigned group:{" "}
                  <strong className="text-[#7d1422]">{ageGroupPreview}</strong>
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-[13.5px] font-semibold text-[#181716]">
                  Home Parish (optional)
                </label>
                <input
                  type="text"
                  value={parish}
                  onChange={(e) => setParish(e.target.value)}
                  className="w-full rounded-md border border-[#d6cec0] px-3.5 py-2.5 text-[15px] text-[#181716] outline-none focus:border-[#7d1422]"
                />
              </div>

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
                  minLength={6}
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
                {busy ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-[14px] text-[#55524d]">
              Already have an account?{" "}
              <Link
                href="/interactive/login"
                className="font-semibold text-[#7d1422] underline underline-offset-4"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
