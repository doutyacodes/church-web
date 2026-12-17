import React from "react";
import {
  BankIcon,
  CardsIcon,
  CryptoIcon,
  DownloadIcon,
  GiftIcon,
  ManageIcon,
  MailIcon,
  RepeatIcon,
  ShieldLockIcon,
  StocksIcon,
  ChurchIcon,
} from "./GivingIcons";
import { GIVE_NOW_URL, PillLink } from "./GivingShell";
import { PaymentChips, PhoneMock } from "./GivingParts";

const FEATURES = [
  {
    title: "Choose Your Payment Method",
    body: "It’s easier than ever to take action on your generosity. Open the app and choose Apple Pay, Google Pay, PayPal, Venmo, your bank account, or a debit or credit card.",
    Icon: CardsIcon,
    visual: <PaymentChips />,
  },
  {
    title: "Make Your Giving Recurring",
    body: "Consistently returning the tithe to God has never been easier. Tap the recurring toggle and set the frequency that works for you.",
    Icon: RepeatIcon,
  },
  {
    title: "Give Quickly, Safely, and Securely",
    body: "We won’t get too technical, but your personal data in the Life.Church app is protected by some of the most powerful digital security systems available.",
    Icon: ShieldLockIcon,
  },
  {
    title: "Set Up Offerings",
    body: "God made each of us unique, including how we make a difference through our giving. Go beyond the tithe and give directly to a fund that’s meaningful to you.",
    Icon: GiftIcon,
  },
  {
    title: "Manage Your Gift Anytime",
    body: "See how God has been faithful as you’ve given over time. Manage upcoming gifts and view your giving history at any time, from anywhere.",
    Icon: ManageIcon,
  },
  {
    title: "Ways to Give on the Weekend",
    body: "Give in person at a weekend service with the Life.Church app, cash, or check. During the service, black buckets are passed where you can drop in a giving envelope.",
    Icon: ChurchIcon,
  },
];

const NON_CASH = [
  { label: "Stocks, bonds, and mutual funds", Icon: StocksIcon },
  { label: "Retirement assets, bequests, and trusts", Icon: BankIcon },
  { label: "Cryptocurrency: Bitcoin, ETH, and more", Icon: CryptoIcon },
];

export function WaysToGive() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="ways-hero"
        className="w-full bg-[#09c1a1] text-white overflow-hidden"
      >
        <div className="lc-container py-12 sm:py-[72px] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left">
            <h1
              id="ways-hero"
              className="text-[40px] sm:text-[64px] font-black leading-[1.02] mb-5"
            >
              The easiest and best way to give.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.45] mb-7">
              With the Life.Church app, giving is easier than ever. Make your
              gift recurring, use Apple Pay, and more—all right in the app.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <PillLink href={GIVE_NOW_URL} icon>
                Give Now
              </PillLink>
              <PillLink
                href="https://www.life.church/app"
                outline
                icon={<DownloadIcon className="w-5 h-5 shrink-0" />}
              >
                Download the App
              </PillLink>
            </div>
          </div>
          <PhoneMock />
        </div>
      </section>

      {/* Feature rows */}
      <section className="w-full bg-white">
        {FEATURES.map(({ title, body, Icon, visual }, i) => (
          <div
            key={title}
            className={`py-12 sm:py-16 ${i % 2 === 1 ? "bg-[#f6f6f6]" : "bg-white"}`}
          >
            <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
              <div
                className={`flex justify-center ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                {visual ?? (
                  <div className="flex items-center justify-center w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] rounded-full bg-[#e6f9f5]">
                    <Icon className="w-[88px] h-[88px] sm:w-[110px] sm:h-[110px]" />
                  </div>
                )}
              </div>
              <div className="text-center md:text-left">
                <Icon className="w-10 h-10 mb-3 mx-auto md:mx-0 md:hidden" />
                <h2 className="text-[26px] sm:text-[34px] font-black leading-[1.1] text-[#191a18] mb-3">
                  {title}
                </h2>
                <p className="text-[18px] leading-[1.6] text-[#404041]">{body}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Non-cash giving */}
      <section
        id="non-cash-giving"
        className="w-full bg-[#09c1a1] text-white py-14 sm:py-20 scroll-mt-24"
      >
        <div className="max-w-[760px] mx-auto px-4 text-center">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] mb-4">
            Non-Cash Giving
          </h2>
          <p className="text-[18px] sm:text-[20px] leading-[1.5] mb-8">
            You don’t have to limit your giving to dollars and cents. We can
            accept non-cash gifts, including:
          </p>
          <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {NON_CASH.map(({ label, Icon }) => (
              <li
                key={label}
                className="lc-action-card flex flex-col items-center gap-3 p-5 text-[#404041]"
              >
                <Icon className="w-14 h-14" />
                <span className="text-[16px] font-semibold leading-[1.35]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Giving team */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[640px] mx-auto px-4 text-center">
          <MailIcon className="w-16 h-16 mx-auto mb-4" />
          <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#09c1a1] mb-2">
            Connect With Our Giving Team
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-black leading-[1.1] text-[#191a18] mb-3">
            Have more questions?
          </h2>
          <p className="text-[18px] leading-[1.55] text-[#404041] mb-7">
            If you’ve got questions about what you can give and how to give it,
            we’d love to help you figure it out.
          </p>
          <PillLink href="/giving/faq" tone="onLight">
            Learn More
          </PillLink>
        </div>
      </section>
    </>
  );
}
