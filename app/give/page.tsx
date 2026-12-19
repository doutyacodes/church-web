"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GivingShell } from "@/components/giving/GivingShell";

const FUNDS = [
  "Tithe",
  "New Locations",
  "Local & Global Missions",
  "NextGen",
  "YouVersion",
  "Free Resources",
];

const AMOUNTS = ["25", "50", "100", "250", "500"];

export default function GiveOnlinePage() {
  const [fund, setFund] = useState("Tithe");
  const [amount, setAmount] = useState("100");
  const [frequency, setFrequency] = useState<"One-Time" | "Weekly" | "Monthly">(
    "One-Time"
  );
  const [method, setMethod] = useState<"Card" | "Bank Account" | "Apple Pay">(
    "Card"
  );
  const [confirmed, setConfirmed] = useState(false);

  return (
    <GivingShell>
      <section className="w-full bg-[#f6f6f6] py-12 sm:py-16">
            <div className="max-w-[580px] mx-auto px-4">
              <div className="bg-white rounded-[12px] shadow-[0_8px_28px_rgba(0,0,0,0.09)] border border-[#ececec] p-6 sm:p-8">
                <div className="text-center mb-6">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#09c1a1] mb-1">
                    Generosity
                  </p>
                  <h1 className="text-[28px] sm:text-[34px] font-black text-[#191a18]">
                    Give Online
                  </h1>
                  <p className="text-[15px] text-[#666667] mt-1">
                    Thank you for making an eternal difference through your
                    generosity.
                  </p>
                </div>

                {confirmed ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#09c1a1]/15 text-[#09c1a1] mx-auto flex items-center justify-center text-2xl font-black">
                      ✓
                    </div>
                    <h2 className="text-[22px] font-bold text-[#191a18]">
                      Gift Preview Ready
                    </h2>
                    <p className="text-[16px] text-[#404041]">
                      ${amount} ({frequency}) designated to{" "}
                      <strong>{fund}</strong> via {method}. Payment processing
                      will connect in the backend phase.
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmed(false)}
                      className="lc-btn-primary-light px-7 py-2.5 text-[15px] cursor-pointer"
                    >
                      Adjust Gift
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setConfirmed(true);
                    }}
                    className="space-y-5"
                  >
                    {/* Amount */}
                    <div>
                      <label
                        htmlFor="give-amount"
                        className="block text-sm font-bold text-[#191a18] mb-2"
                      >
                        Amount (USD)
                      </label>
                      <div className="grid grid-cols-5 gap-2 mb-2.5">
                        {AMOUNTS.map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setAmount(val)}
                            className={`h-10 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
                              amount === val
                                ? "bg-[#09c1a1] text-white border-[#09c1a1]"
                                : "bg-white text-[#191a18] border-[#dad8d6] hover:border-[#09c1a1]"
                            }`}
                          >
                            ${val}
                          </button>
                        ))}
                      </div>
                      <input
                        id="give-amount"
                        type="number"
                        min="1"
                        required
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-[#dad8d6] text-[#191a18] font-bold"
                      />
                    </div>

                    {/* Fund */}
                    <div>
                      <label
                        htmlFor="give-fund"
                        className="block text-sm font-bold text-[#191a18] mb-1.5"
                      >
                        Fund
                      </label>
                      <select
                        id="give-fund"
                        value={fund}
                        onChange={(e) => setFund(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-[#dad8d6] text-[#191a18] bg-white"
                      >
                        {FUNDS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Frequency */}
                    <div>
                      <span className="block text-sm font-bold text-[#191a18] mb-1.5">
                        Frequency
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(["One-Time", "Weekly", "Monthly"] as const).map(
                          (freq) => (
                            <button
                              key={freq}
                              type="button"
                              onClick={() => setFrequency(freq)}
                              className={`h-10 rounded-lg text-sm font-semibold border cursor-pointer ${
                                frequency === freq
                                  ? "bg-[#191a18] text-white border-[#191a18]"
                                  : "bg-white text-[#404041] border-[#dad8d6]"
                              }`}
                            >
                              {freq}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <span className="block text-sm font-bold text-[#191a18] mb-1.5">
                        Payment Method
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Card", "Bank Account", "Apple Pay"] as const).map(
                          (m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setMethod(m)}
                              className={`h-10 rounded-lg text-sm font-semibold border cursor-pointer ${
                                method === m
                                  ? "bg-[#e6f9f5] text-[#057a65] border-[#09c1a1]"
                                  : "bg-white text-[#404041] border-[#dad8d6]"
                              }`}
                            >
                              {m}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 rounded-full bg-[#09c1a1] hover:bg-[#07a98d] text-white font-bold text-[16px] transition-colors cursor-pointer"
                    >
                      Continue to Give ${amount || "0"}
                    </button>

                    <p className="text-center text-xs text-[#777779]">
                      Questions about non-cash gifts or stocks?{" "}
                      <Link
                        href="/giving/ways"
                        className="text-[#009ecc] hover:underline"
                      >
                        See Ways to Give
                      </Link>
                    </p>
                  </form>
                )}
              </div>
            </div>
      </section>
    </GivingShell>
  );
}
