"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function InvitePage() {
  const [copied, setCopied] = useState(false);
  const [campus, setCampus] = useState("Life.Church Online");
  const [friendName, setFriendName] = useState("");
  const [sentNote, setSentNote] = useState(false);

  const shareText = `Hey${friendName ? ` ${friendName}` : ""}! Come join me at ${campus} this weekend—I think you’ll really enjoy it!`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="relative w-full py-16 sm:py-24 bg-[#191a18] text-white overflow-hidden">
          <Image
            src="/images/pages/invite-friends.jpg"
            alt="Friends laughing and walking together"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 max-w-[680px] mx-auto px-4 text-center">
            <h1 className="text-[40px] sm:text-[60px] font-black leading-none mb-4">
              Invite a Friend
            </h1>
            <p className="text-[18px] sm:text-[20px] text-white/90 leading-relaxed">
              One simple invitation can change someone’s eternity. Customize a
              quick message and invite someone to join you this weekend.
            </p>
          </div>
        </section>

        {/* Interactive Invite Builder */}
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="max-w-[680px] mx-auto px-4">
            <div className="rounded-[12px] border border-[#ececec] bg-[#f8f8f8] p-6 sm:p-8 shadow-sm">
              <h2 className="text-[24px] font-bold text-[#191a18] mb-5">
                Create Your Personal Invite
              </h2>

              <div className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="invite-friend-name"
                    className="block text-sm font-semibold text-[#191a18] mb-1"
                  >
                    Friend’s First Name (Optional)
                  </label>
                  <input
                    id="invite-friend-name"
                    type="text"
                    value={friendName}
                    onChange={(e) => setFriendName(e.target.value)}
                    placeholder="e.g., Alex"
                    className="w-full h-11 px-3 rounded-lg bg-white border border-[#dad8d6] text-[#191a18]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-campus"
                    className="block text-sm font-semibold text-[#191a18] mb-1"
                  >
                    Which Location?
                  </label>
                  <select
                    id="invite-campus"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-white border border-[#dad8d6] text-[#191a18]"
                  >
                    <option value="Life.Church Online">
                      Life.Church Online
                    </option>
                    <option value="Life.Church Edmond">
                      Life.Church Edmond
                    </option>
                    <option value="Life.Church Wellington">
                      Life.Church Wellington
                    </option>
                    <option value="Life.Church West Palm Beach">
                      Life.Church West Palm Beach
                    </option>
                    <option value="Life.Church Fort Worth">
                      Life.Church Fort Worth
                    </option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-[#e5e5e5] mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#777779] mb-1">
                  Preview Message
                </p>
                <p className="text-[16px] text-[#191a18]">{shareText}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="lc-btn-primary-light px-6 py-2.5 text-[15px] cursor-pointer"
                >
                  {copied ? "Copied Invite Text!" : "Copy Invite Text"}
                </button>
                <button
                  type="button"
                  onClick={() => setSentNote(true)}
                  className="px-6 py-2.5 rounded-full border border-[#191a18] text-[#191a18] text-[15px] font-semibold hover:bg-white cursor-pointer"
                >
                  Mark Invite Ready
                </button>
              </div>

              {sentNote && (
                <p className="mt-4 text-sm font-semibold text-[#00946e]">
                  Your invite is ready to share via text, email, or social!
                </p>
              )}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/locations"
                className="text-[15px] font-bold text-[#009ecc] hover:underline"
              >
                Check all campus locations &amp; service times →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
