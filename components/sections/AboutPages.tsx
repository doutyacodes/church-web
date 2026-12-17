import React from "react";
import Image from "next/image";
import {
  CardGrid,
  FaqGroups,
  Photo,
  PX,
  pexels,
  IMG,
  IconBand,
  PhotoHero,
  SplitRow,
  unsplash,
} from "../section/Blocks";
import { SectionShell } from "../section/SectionShell";
import { LocationPicker } from "../section/LocationPicker";
import {
} from "../section/Icons";

const TABS = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "What to Expect", href: "/who-we-are/what-to-expect" },
  { label: "Our Beliefs", href: "/who-we-are/our-beliefs" },
];

export function AboutShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="About Us" tabs={TABS} accent="#191a18" tint="#f6f6f6">
      {children}
    </SectionShell>
  );
}

export function WhoWeAre() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.stageTalk)}
        badge={<span className="text-[22px] sm:text-[28px] font-bold">Our Mission</span>}
        title="To lead people to become fully devoted followers of Christ."
        body="That’s how we’re able to make a difference, and it’s the driving force behind everything we do."
      />

      <SplitRow
        bg="white"
        plainTitle
        title="Our Story"
        visual={<ImageCard src={unsplash(IMG.crowd, 900)} />}
        body={
          <>
            <p>
              When Life.Church started in 1996, we gathered together in
              whatever place would hold us. Today, Life.Church is a diverse
              group of people meeting in cities across the United States and
              around the world.
            </p>
            <p>
              We love to gather, but we know it’s not just about getting
              together. Church is more than a place to go. It’s who we are as
              followers of Christ.
            </p>
          </>
        }
        ctas={[{ label: "Our Beliefs", href: "/who-we-are/our-beliefs" }]}
      />

      <SplitRow
        reverse
        bg="gray"
        plainTitle
        title="Experience Life.Church for Yourself"
        visual={<LocationPicker />}
        body={
          <p>
            Find out what you can expect when you attend at a Life.Church
            location or at Life.Church Online.
          </p>
        }
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="lc-container">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-3">
            Our Leadership
          </h2>
          <p className="text-[20px] sm:text-[24px] leading-[1.45] max-w-[760px]">
            Our Directional Leadership Team works together to shape the vision
            and direction of Life.Church.
          </p>
        </div>
      </section>

      <IconBand
        compact
        bg="dark"
        title={<>Connect with Life.Church.<br />Anytime, anywhere.</>}
        ctas={[
          { label: "Download the Life.Church App", href: "/giving/ways" },
          { label: "What to Expect", href: "/who-we-are/what-to-expect", outline: true },
        ]}
      />
    </>
  );
}

function ImageCard({ src }: { src: string }) {
  return (
    <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-[16px] overflow-hidden bg-[#ececec]">
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 560px"
        className="object-cover"
      />
    </div>
  );
}

export function WhatToExpect() {
  const bullets = (items: string[]) => (
    <ul className="list-disc pl-5 space-y-2 text-left">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.crowd)}
        title="Everyone’s invited!"
        body="Life.Church started with a simple idea: What if there were a church where you could just come as you are? Wherever you are on your journey, there’s a place for you here."
      />

      <section className="w-full bg-white pt-14 sm:pt-20">
        <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-center text-[#191a18]">
          What to Expect
        </h2>
      </section>

      <SplitRow
        bg="white"
        plainTitle
        title="Life.Church Locations"
        visual={<Photo src={unsplash(IMG.church, 900)} ratio="aspect-[568/420]" />}
        body={bullets([
          "Each service lasts one hour",
          "Thought-provoking and engaging messages based on the Bible",
          "Video teaching from Senior Pastor Craig Groeschel or a Life.Church pastor",
          "High-energy worship music",
          "Fun teaching for your kids",
        ])}
        ctas={[{ label: "Find a Location", href: "/locations" }]}
      />
      <SplitRow
        reverse
        bg="white"
        plainTitle
        title="Life.Church Online"
        visual={<Photo src={unsplash(IMG.phone, 900)} ratio="aspect-[568/420]" />}
        body={bullets([
          "Over 130 services throughout the week at live.life.church, social media channels, and YouTube",
          "Real community with others around the world through live chat and prayer",
          "Gather at Watch Parties in cities everywhere for you and your friends",
          "Timely messages from Senior Pastor Craig Groeschel or a Life.Church pastor",
          "High-energy worship music",
        ])}
        ctas={[{ label: "Attend Online", href: "https://live.life.church" }]}
      />

      <CardGrid
        bg="gray"
        cols={2}
        small
        heading="There’s a place for everyone at Life.Church."
        cards={[
          { image: pexels(PX.kidsClass, 800), title: "Kids Ministry", body: "Children from birth-6th grade learn who God is and understand who they are in LifeKids.", cta: { label: "LifeKids", href: "/kids" } },
          { image: pexels(PX.youthOutside, 800), title: "Student Ministry", body: "Switch exists to lead 6th-12th grade students to become fully devoted followers of Christ.", cta: { label: "Switch", href: "/switch" } },
          { image: pexels(PX.smallGroup, 800), title: "LifeGroups", body: "Find community where you can grow spiritually and be encouraged in the highs and lows of life.", cta: { label: "LifeGroups", href: "/lifegroups" } },
          { image: pexels(PX.handsTogether, 800), title: "Missions", body: "Bring the hope and healing of Christ to people of every age, location, and language.", cta: { label: "Missions", href: "/missions" } },
        ]}
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">
            First Time FAQ
          </h2>
          <FaqGroups
            groups={[
              {
                title: "Your first visit",
                items: [
                  { q: "What happens when I attend the first time?", a: "You’ll be welcomed into a friendly, casual environment by people who are excited to see you. We’ll help you find your seat so you have the best experience." },
                  { q: "What do I wear to a church service?", a: "Everyone has their own style, from casual to professional. Church isn’t about what you wear, it’s about who you are on the inside. Come just as you are." },
                  { q: "What if I have questions?", a: "Talk with a pastor or caring volunteer. At a location, visit the Info Wall outside the auditorium. Online, you can always connect with us and send a question." },
                  { q: "What about my kids?", a: "Your kids will love LifeKids! While you attend service, they’ll learn about God through age-specific lessons, games, and small groups." },
                ],
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}

const BELIEFS: { title: string; body: string; refs: string }[] = [
  {
    title: "God is the Creator and Ruler of the universe.",
    body: "He has eternally existed as the Father, the Son, and the Holy Spirit. The three are coequal and are one God.",
    refs: "Genesis 1:1, 26-27 · Psalm 90:2 · Matthew 28:19 · 2 Corinthians 13:14",
  },
  {
    title: "Jesus is the Son of God.",
    body: "Jesus lived a sinless human life and offered Himself as the perfect sacrifice for the sins of all people by dying on a cross. He arose from the dead after three days, ascended to Heaven, and will return someday to reign as King.",
    refs: "Matthew 1:22-23 · Isaiah 9:6 · John 1:1-5 · 1 Corinthians 15:3-4 · Acts 1:9-11",
  },
  {
    title: "The Holy Spirit lives in each Christian from salvation.",
    body: "He makes people aware of their need for Jesus, provides Christians with power for living and understanding of spiritual truth, and gives every believer spiritual gifts when they are saved.",
    refs: "Acts 1:8 · John 14:16-17 · Galatians 5:25 · 1 Corinthians 3:16",
  },
  {
    title: "The Bible is God’s Word to us.",
    body: "Written by human authors under the supernatural guidance of the Holy Spirit, it is the supreme source of truth for Christian beliefs about living and is truth without error.",
    refs: "2 Timothy 3:16 · 2 Peter 1:20-21 · Psalm 119:105 · Isaiah 55:11",
  },
  {
    title: "People are the supreme object of God’s creation.",
    body: "People are made in the spiritual image of God, to be like Him in character. Every person has tremendous potential, yet we are separated from God by sin.",
    refs: "Genesis 1:27 · Psalm 8:3-6 · Romans 3:23",
  },
];

export function OurBeliefs() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.worshipHands)}
        title="What does Life.Church believe?"
        body="Our beliefs guide and inspire our mission to lead people to become fully devoted followers of Christ. Here’s what we believe as a church."
      />
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-center text-[#191a18] mb-8">
            Our Beliefs
          </h2>
          <div className="space-y-3">
            {BELIEFS.map((b, i) => (
              <details key={b.title} open={i === 0} className="group rounded-lg border border-[#d6eef5] bg-[#f2fbfd] px-5 sm:px-6">
                <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none text-[18px] sm:text-[20px] font-bold text-[#191a18] [&::-webkit-details-marker]:hidden">
                  {b.title}
                  <span aria-hidden="true" className="text-[#009ecc] text-[22px] leading-none transition-transform duration-200 group-open:rotate-180">⌃</span>
                </summary>
                <div className="pb-5">
                  <p className="text-[17px] leading-[1.6] mb-3">{b.body}</p>
                  <p className="text-[14px] font-semibold text-[#777779]">{b.refs}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="lc-container">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-center text-[#191a18] mb-10">
            Our Values
          </h2>
          <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
            {[
              ["We will honor Christ and His Word.", "Everything we do points back to Jesus and the Bible."],
              ["We will treasure people.", "Every person matters to God, so every person matters to us."],
              ["We will be generous.", "We give freely of our time, talents, and resources."],
              ["We will do whatever it takes.", "Reaching people for Christ is worth every sacrifice."],
            ].map(([t, b]) => (
              <li key={t} className="lc-action-card p-6">
                <h3 className="text-[24px] font-bold text-[#191a18] mb-2">{t}</h3>
                <p className="text-[17px] leading-[1.5]">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <IconBand
        compact
        bg="white"
        title="Life.Church is part of the global Church."
        body={<p>We’re grateful to partner with churches around the world to bring the hope of Christ to every nation.</p>}
        ctas={[{ label: "For Churches", href: "/churches" }]}
      />
    </>
  );
}
