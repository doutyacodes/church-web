import React from "react";
import { ChevronIcon, DocumentIcon, ShieldCheckIcon } from "./GivingIcons";
import { GIVE_NOW_URL, PillLink } from "./GivingShell";

const GROUPS: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    title: "General Questions",
    items: [
      {
        q: "What happens to my money when I give to Life.Church?",
        a: (
          <>
            <p>When you give, God does something amazing:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>He multiplies your gifts and does more with them than any of us could imagine.</li>
              <li>Your tithe becomes part of His plan to resource the local church.</li>
              <li>You also take part in what He’s doing through local and global mission partners.</li>
            </ul>
          </>
        ),
      },
      {
        q: "Is Life.Church a 501(c)(3) charitable organization?",
        a: "Yes. Life.Church is a U.S. not-for-profit and meets the tax-exempt requirements of section 501(c)(3) of the Internal Revenue Code.",
      },
      {
        q: "Should I give to the tithe or a specific area?",
        a: "Start with the tithe, trusting God with the first 10% of your income. Beyond the tithe, you can give an offering to one of five areas: New Locations, Local & Global Missions, NextGen, YouVersion, or Free Resources.",
      },
    ],
  },
  {
    title: "Giving History and Annual Statements",
    items: [
      {
        q: "Where can I find my giving history?",
        a: (
          <>
            <p className="font-semibold">On the website</p>
            <p className="mb-2">Log into your account and select Giving to see your history.</p>
            <p className="font-semibold">In the app</p>
            <p>
              Tap the Giving icon, tap the “•••” menu, then tap Giving History.
              Make sure you’re logged in with the right email and have the
              correct year selected.
            </p>
          </>
        ),
      },
      {
        q: "How can I get my annual giving statement?",
        a: "Sign into your Life.Church account on the website or in the app at any time to access your giving history and annual statements.",
      },
    ],
  },
];

export function GivingFaq() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="faq-hero"
        className="w-full bg-[#09c1a1] text-white"
      >
        <div className="max-w-[760px] mx-auto px-4 py-14 sm:py-24 text-center">
          <h1
            id="faq-hero"
            className="text-[40px] sm:text-[64px] font-black leading-[1.05] mb-3"
          >
            Giving is more than a transaction.
          </h1>
          <p className="text-[32px] sm:text-[48px] font-black leading-[1.1] mb-6">
            It’s a spiritual practice.
          </p>
          <p className="text-[18px] sm:text-[20px] leading-[1.5] mb-8">
            Whether you’re exploring giving as a next step with Christ or you’re
            a long-time giver, we’re here to help. Learn about the logistics of
            giving below, and if you still have questions, just email the Giving
            Team.
          </p>
          <PillLink href={GIVE_NOW_URL} icon>
            Give Now
          </PillLink>
        </div>
      </section>

      {/* Accountability */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[760px] mx-auto px-4 text-center">
          <ShieldCheckIcon className="w-[72px] h-[72px] mx-auto mb-4" />
          <h2 className="text-[28px] sm:text-[36px] font-black leading-[1.1] text-[#191a18] mb-4">
            Accountability and Integrity
          </h2>
          <p className="text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-[#191a18] mb-4">
            We will always honor your gifts with faithful stewardship, ethical
            practices, and transparency.
          </p>
          <p className="text-[18px] leading-[1.6] text-[#404041] mb-8">
            Life.Church is accredited by the Evangelical Council for Financial
            Accountability and adheres to high standards of biblical
            accountability, board governance, and financial transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <PillLink
              href="/giving/faq#statements"
              tone="onLight"
              outline
              icon={<DocumentIcon className="w-5 h-5 shrink-0" color="currentColor" strokeWidth={2.6} />}
            >
              Current Financial Statements
            </PillLink>
            <PillLink
              href="/giving/faq#statements"
              tone="onLight"
              outline
              icon={<DocumentIcon className="w-5 h-5 shrink-0" color="currentColor" strokeWidth={2.6} />}
            >
              Audited Financial Statements
            </PillLink>
          </div>
          <span id="statements" />
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[28px] sm:text-[36px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">
            Giving FAQs
          </h2>
          {GROUPS.map((g) => (
            <div key={g.title} className="mb-10 last:mb-0">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#09c1a1] mb-3">
                {g.title}
              </h3>
              <div className="rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] divide-y divide-[#ececec]">
                {g.items.map((item) => (
                  <details key={item.q} className="group px-5 sm:px-6">
                    <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-[17px] sm:text-[18px] font-semibold text-[#191a18] [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <ChevronIcon className="w-5 h-5 shrink-0 text-[#09c1a1] transition-transform duration-200 group-open:rotate-90" />
                    </summary>
                    <div className="pb-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#404041]">
                      {typeof item.a === "string" ? <p>{item.a}</p> : item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
