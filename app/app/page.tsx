import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Life.Church App | Life.Church",
};

const APP_FEATURES = [
  {
    title: "Watch & Listen Anywhere",
    body: "Stream recent weekend messages, message series, and Life.Church Worship music from your phone or tablet.",
    href: "/media/messages",
    cta: "Browse Messages",
  },
  {
    title: "Give Safely & Easily",
    body: "Set up recurring giving, choose a fund, or give in seconds with Apple Pay, Google Pay, or debit/bank transfer.",
    href: "/give",
    cta: "Explore Giving",
  },
  {
    title: "Connect at Your Campus",
    body: "Check service times, pre-register kids for LifeKids, take sermon notes, and discover upcoming events at your location.",
    href: "/locations",
    cta: "Find Your Location",
  },
  {
    title: "Grow During the Week",
    body: "Jump into Bible reading plans, LifeGroup discussion guides, and daily encouragement tailored to your next step.",
    href: "/tools",
    cta: "More Growth Tools",
  },
];

export default function AppPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="w-full bg-[#191a18] text-white py-14 sm:py-20">
          <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-wider text-[#00a8d8] mb-2">
                Mobile App
              </p>
              <h1 className="text-[38px] sm:text-[56px] font-black leading-[1.04] mb-4">
                The Life.Church App
              </h1>
              <p className="text-[18px] sm:text-[20px] text-white/90 leading-relaxed mb-7">
                Everything you need to stay connected with God and your church
                family—right in your pocket. Available free for iOS and Android.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lc-btn-primary-dark px-7 py-3 text-[15px]"
                >
                  Download for iOS
                </a>
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lc-btn-secondary-dark px-7 py-3 text-[15px]"
                >
                  Download for Android
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden shadow-2xl">
              <Image
                src="/images/pages/mobile-app.jpg"
                alt="Person using the Life.Church mobile app"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="lc-container">
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#191a18] text-center mb-10">
              What You Can Do in the App
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {APP_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="lc-action-card p-6 sm:p-8 border border-[#ececec] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-[22px] font-bold text-[#191a18] mb-2">
                      {f.title}
                    </h3>
                    <p className="text-[16px] text-[#404041] leading-relaxed mb-5">
                      {f.body}
                    </p>
                  </div>
                  <Link
                    href={f.href}
                    className="text-[15px] font-bold text-[#009ecc] hover:underline self-start"
                  >
                    {f.cta} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
