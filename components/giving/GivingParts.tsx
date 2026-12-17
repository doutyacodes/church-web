import React from "react";

/** Simple CSS phone illustration showing the in-app giving screen */
export function PhoneMock({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto w-[220px] sm:w-[250px] rounded-[34px] bg-[#111] p-[7px] shadow-[0_18px_40px_rgba(0,0,0,0.25)] ${className}`}
    >
      <div className="rounded-[28px] bg-white px-4 pt-6 pb-5 text-[#191a18]">
        <div className="mx-auto mb-4 h-[18px] w-[70px] rounded-full bg-[#111]" />
        <p className="text-[11px] text-[#777779] mb-1">Life.Church</p>
        <p className="text-[34px] font-bold leading-none mb-4">
          <span className="text-[16px] align-top text-[#09c1a1]">$</span>250
        </p>
        <div className="rounded-lg bg-[#f6f6f6] p-3 space-y-2 text-[11px] mb-3">
          <div className="flex justify-between">
            <span>Frequency</span>
            <span className="font-semibold">Monthly</span>
          </div>
          <div className="flex justify-between">
            <span>Process date</span>
            <span className="font-semibold">Today</span>
          </div>
        </div>
        <div className="rounded-lg border border-[#dad8d6] p-3 text-[12px] font-semibold mb-4">
          Apple Pay
        </div>
        <div className="rounded-full bg-[#09c1a1] py-2.5 text-center text-[12px] font-bold text-white">
          Give $250 Now
        </div>
      </div>
    </div>
  );
}

/** Row of payment-method chips (Apple Pay, Google Pay, PayPal, ...) */
export function PaymentChips() {
  const chips = ["Apple Pay", "Google Pay", "Venmo", "PayPal", "Bank", "Debit / Credit"];
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-3 gap-3 max-w-[360px] mx-auto"
    >
      {chips.map((c) => (
        <div
          key={c}
          className="h-[64px] rounded-xl border border-[#dad8d6] bg-white shadow-sm flex items-center justify-center text-center text-[12px] font-bold text-[#404041] px-1"
        >
          {c}
        </div>
      ))}
    </div>
  );
}
