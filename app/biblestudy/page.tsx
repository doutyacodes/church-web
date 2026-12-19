import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "How to Study the Bible | Life.Church",
};

const STEPS = [
  {
    step: "1",
    title: "Start with Prayer",
    body: "Before you open Scripture, take 30 seconds to ask God to open your heart and help you understand what you’re reading.",
  },
  {
    step: "2",
    title: "Choose a Starting Point",
    body: "If you’re new to the Bible, start with the Gospel of John or Mark in the New Testament—or pick a topical reading plan.",
  },
  {
    step: "3",
    title: "Read Slowly & Ask Questions",
    body: "Notice who is speaking, who they’re talking to, and what stands out. Don’t rush for volume—aim for connection.",
  },
  {
    step: "4",
    title: "Write Down One Takeaway",
    body: "Summarize one truth about God and one practical way you can live differently today.",
  },
  {
    step: "5",
    title: "Talk It Over With Others",
    body: "Faith grows best in community. Share what you’re learning with a LifeGroup or trusted friend.",
  },
];

export default function BibleStudyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="w-full bg-[#f6f6f6] py-12 sm:py-20 border-t border-[#ececec]">
          <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-wider text-[#009ecc] mb-2">
                Bible Study Guide
              </p>
              <h1 className="text-[36px] sm:text-[54px] font-black leading-[1.06] text-[#191a18] mb-4">
                How to Study the Bible
              </h1>
              <p className="text-[18px] text-[#404041] leading-relaxed mb-6">
                You don’t have to be a scholar to understand God’s Word. Follow
                these five simple steps to build a meaningful daily rhythm.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/lifegroups/resources"
                  className="lc-btn-primary-light px-7 py-2.5 text-[15px]"
                >
                  Explore Study Guides
                </Link>
                <Link
                  href="/media/messages"
                  className="px-7 py-2.5 rounded-full border border-[#191a18] text-[#191a18] text-[15px] font-semibold hover:bg-white"
                >
                  Watch Messages
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden shadow-lg">
              <Image
                src="/images/pages/bible-study.jpg"
                alt="Open Bible on a wooden study table"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5 Steps */}
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="max-w-[820px] mx-auto px-4">
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#191a18] text-center mb-10">
              Five Simple Steps
            </h2>
            <ol className="space-y-5 list-none m-0 p-0">
              {STEPS.map((s) => (
                <li
                  key={s.step}
                  className="lc-action-card p-6 border border-[#ececec] flex items-start gap-5"
                >
                  <span className="w-10 h-10 rounded-full bg-[#009ecc] text-white font-black text-lg flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-bold text-[#191a18] mb-1">
                      {s.title}
                    </h3>
                    <p className="text-[16px] text-[#404041] leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
