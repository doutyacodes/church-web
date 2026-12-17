import React from "react";
import Image from "next/image";
import {
  BibleIcon,
  ChurchIcon,
  GlobeHeartIcon,
  HeartHandIcon,
  LocationPinIcon,
  NextGenIcon,
  ToolsIcon,
} from "./GivingIcons";
import { GIVE_NOW_URL, PillLink } from "./GivingShell";
import { PhoneMock } from "./GivingParts";

const CAUSES = [
  {
    title: "New Locations",
    body: "Fuel the effort to reach people who don’t know Christ by helping launch new Life.Church locations.",
    cta: "Give to New Locations",
    Icon: LocationPinIcon,
  },
  {
    title: "Local & Global Missions",
    body: "Provide relief to people in crisis and help transform lives alongside mission partners in our communities and around the world.",
    cta: "Give to Local & Global Missions",
    Icon: GlobeHeartIcon,
  },
  {
    title: "NextGen",
    body: "Invest in the next generation as we lead kids and youth to know who God is and who they are in Him.",
    cta: "Give to NextGen",
    Icon: NextGenIcon,
  },
  {
    title: "YouVersion",
    body: "Accelerate efforts to develop technology so every person on earth can engage with the Bible.",
    cta: "Give to YouVersion",
    Icon: BibleIcon,
  },
  {
    title: "Free Resources",
    body: "Equip churches, pastors, and individuals with free tools and content that help them know and share Christ.",
    cta: "Give to Free Resources",
    Icon: ToolsIcon,
  },
];

export function WhyGive() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="giving-hero"
        className="relative overflow-hidden w-full bg-[#191a18] text-white"
      >
        <Image
          src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1920&q=70"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.25) 100%)",
          }}
        />
        <div className="relative z-10 lc-container py-14 sm:py-[120px] min-h-[420px] sm:min-h-[560px] flex items-center">
          <div className="max-w-[560px]">
            <h1
              id="giving-hero"
              className="text-[40px] sm:text-[64px] font-black leading-[1.02] mb-5"
            >
              Your giving is changing the world.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.45] mb-7">
              You can support the work Life.Church is doing in your community
              and around the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <PillLink href={GIVE_NOW_URL} icon>
                Give Now
              </PillLink>
              <PillLink href="/giving/ways#non-cash-giving" outline>
                Non-Cash Giving
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* Tithing */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[720px] mx-auto px-4 text-center">
          <HeartHandIcon className="w-[72px] h-[72px] mx-auto mb-4" />
          <h2 className="text-[32px] sm:text-[36px] font-black leading-[1.1] text-[#191a18] mb-5">
            Tithing
          </h2>
          <p className="text-[22px] sm:text-[26px] font-semibold leading-[1.25] text-[#191a18] mb-5">
            When you tithe, you’re trusting God with your finances.
          </p>
          <p className="text-[18px] leading-[1.6] text-[#404041] mb-8">
            Tithing is a biblical principle: God invites us to give the first
            10% of our income back to Him. We’ve seen Him provide abundantly in
            our church, and we know He will provide for you and your family when
            you put Him first. It’s the one area of the Bible where God says to
            test Him.
          </p>
          <PillLink href={GIVE_NOW_URL} tone="onLight" outline icon>
            Start Your Tithing Journey
          </PillLink>
        </div>
      </section>

      {/* Verse */}
      <section className="w-full bg-[#f6f6f6] py-12 sm:py-14">
        <figure className="max-w-[720px] mx-auto px-4 m-0">
          <blockquote className="m-0 text-[18px] sm:text-[20px] italic leading-[1.6] text-[#404041]">
            “Bring the whole tithe into the storehouse, that there may be food
            in my house. Test me in this,” says the Lord Almighty, “and see if I
            will not throw open the floodgates of heaven and pour out so much
            blessing that there will not be room enough to store it.”
          </blockquote>
          <figcaption className="mt-3 text-[16px] font-bold text-[#09c1a1]">
            Malachi 3:10 NIV
          </figcaption>
        </figure>
      </section>

      {/* Generosity */}
      <section className="w-full bg-[#09c1a1] text-white py-14 sm:py-20">
        <div className="lc-container">
          <div className="max-w-[760px] mx-auto text-center mb-10 sm:mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] mb-4">
              Generosity
            </h2>
            <p className="text-[22px] sm:text-[28px] font-semibold leading-[1.25] mb-5">
              It’s impossible to out-give God, but you’ll never regret trying.
            </p>
            <p className="text-[18px] leading-[1.6]">
              God gives us good things we don’t deserve and could never earn,
              like grace and forgiveness. He created you with a generous spirit,
              and we want to help you embrace it by giving beyond your tithe
              with an offering to one of these causes.
            </p>
          </div>

          <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {CAUSES.map(({ title, body, cta, Icon }) => (
              <li
                key={title}
                className="lc-action-card flex flex-col text-center p-6 text-[#404041]"
              >
                <Icon className="w-14 h-14 mx-auto mb-3" />
                <h3 className="text-[22px] font-bold text-[#191a18] mb-2">
                  {title}
                </h3>
                <p className="text-[16px] leading-[1.5] mb-5 flex-1">{body}</p>
                <PillLink href={GIVE_NOW_URL} tone="onLight" outline>
                  {cta}
                </PillLink>
              </li>
            ))}

            <li className="flex flex-col items-center justify-center text-center p-6 rounded-lg border border-white/60">
              <ChurchIcon className="w-14 h-14 mb-3" color="#ffffff" />
              <h3 className="text-[22px] font-bold mb-2">
                What happens when I give?
              </h3>
              <p className="text-[16px] leading-[1.5] mb-5">
                Find the answer, our latest financial statements, and more on
                the Giving FAQ page.
              </p>
              <PillLink href="/giving/faq" outline>
                Learn More
              </PillLink>
            </li>
          </ul>
        </div>
      </section>

      {/* App CTA */}
      <section className="w-full bg-white py-14 sm:py-20 overflow-hidden">
        <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#09c1a1] mb-3">
              Discover Ways to Give
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-4">
              The easiest and best way to give.
            </h2>
            <p className="text-[18px] leading-[1.55] text-[#404041] mb-7">
              With the Life.Church app, giving is easier than ever. Make your
              gift recurring, use Apple Pay, and more—all right in the app.
            </p>
            <PillLink href="/giving/ways" tone="onLight">
              Download the App
            </PillLink>
          </div>
          <div className="order-1 md:order-2">
            <PhoneMock />
          </div>
        </div>
      </section>
    </>
  );
}
