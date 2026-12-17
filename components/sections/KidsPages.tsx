import React from "react";
import {
  CardGrid,
  Cover,
  PX,
  Photo,
  VideoThumb,
  PhotoBand,
  Wordmark,
  pexels,
  FaqGroups,
  IconBand,
  PhotoHero,
  SplitRow,
} from "../section/Blocks";
import { SectionShell } from "../section/SectionShell";
import Image from "next/image";
import { PillLink } from "../section/PillLink";
import { SearchBar } from "./SearchBar";
import {
  PlayCircleIcon,
  UserPlusIcon,
} from "../section/Icons";

const ACCENT = "#191a18";
const TABS = [
  { label: "About LifeKids", href: "/kids" },
  { label: "What to Expect", href: "/kids/what-to-expect" },
  { label: "Watch LifeKids", href: "/kids/media" },
  { label: "For Parents", href: "/kids/parents" },
  { label: "LifeKids Music", href: "/kids/music" },
];

export function KidsShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="LifeKids" tabs={TABS} accent={ACCENT} tint="#f8f5f9">
      {children}
    </SectionShell>
  );
}

export function KidsAbout() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.kidsClass)}
        align="left"
        badge={<Wordmark text="LifeKids" />}
        title="LifeKids is the children’s ministry of Life.Church for kids from birth-6th grade."
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[880px] mx-auto px-4 text-center">
          <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.3] text-[#191a18] mb-6">
            We’re dedicated to partnering with parents to lead children to
            become fully devoted followers of Christ.
          </h2>
          <p className="text-[18px] sm:text-[20px] leading-[1.5]">
            Through age-specific lessons, activities, and small groups, children
            from birth-6th grade learn biblical truths and real-life lessons
            they can apply to their lives every week in LifeKids.
          </p>
        </div>
      </section>

      <PhotoBand
        image={pexels(PX.familyPlay, 1800)}
        icon={<UserPlusIcon className="w-10 h-10" />}
        title="New to Life.Church?"
        body="Save time when you check in your kids for the first time."
        primary={{ label: "Pre-Register Your Kids", href: "/kids/what-to-expect" }}
        secondary={{ label: "Find Locations and Times", href: "/locations" }}
      />

      <section className="w-full bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {[
            [pexels(PX.kidsClass, 900), "Biblical Teachings Brought to Life", "The Bible is the most amazing book ever written! We strive to creatively bring its stories to life through age-appropriate activities and discussions that keep kids engaged."],
            [pexels(PX.smallGroup, 900), "Meaningful Relationships", "When you attend the same service each week, your child has the opportunity to build relationships with small group leaders and other kids."],
            [pexels(PX.handsTogether, 900), "Fun!", "When kids have fun at church, they can’t wait to come back! They’ll learn about who God is through games, activities, small groups, and video teaching."],
          ].map(([img, t, b]) => (
            <div key={t as string}>
              <Photo src={img as string} ratio="aspect-[4/3]" className="!max-w-none !rounded-none" />
              <div className="px-6 py-8 text-center">
                <h3 className="text-[24px] sm:text-[28px] font-bold leading-[1.2] text-[#191a18] mb-3">{t as string}</h3>
                <p className="text-[16px] sm:text-[18px] leading-[1.5]">{b as string}</p>
              </div>
            </div>
          ))}
        </div>
        <h2 className="sr-only">What Happens In LifeKids?</h2>
      </section>

      <IconBand
        bg="gray"
        title="Ready for your first visit?"
        ctas={[{ label: "What to Expect", href: "/kids/what-to-expect" }]}
      />
    </>
  );
}

export function KidsExpect() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.kidsClass)}
        title="What to Expect"
        body="Learn what happens when you visit LifeKids!"
      />
      <SplitRow
        reverse
        bg="white"
        plainTitle
        title="LifeKids offers a safe and engaging space for children to learn about biblical truths and the love of God."
        visual={<VideoThumb src={pexels(PX.familyPlay, 1000)} label="What to Expect in LifeKids" />}
        body={<p>After checking in, your child will go in an age-specific classroom where they will spend the hour-long experience participating in fun games, interactive teaching, and small-group time.</p>}
      />
      <section className="relative overflow-hidden w-full text-white">
        <Image src={pexels(PX.kidsClass, 1800)} alt="" aria-hidden="true" fill sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[#c2410c]/70" />
        <div className="relative z-10 lc-container py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="mx-auto w-[220px] sm:w-[250px] rounded-[34px] bg-[#111] p-[7px] shadow-[0_18px_40px_rgba(0,0,0,0.35)]" aria-hidden="true">
            <div className="rounded-[28px] bg-[#f4f4f8] px-4 pt-6 pb-5 text-[#191a18] text-center">
              <div className="mx-auto mb-3 h-[18px] w-[70px] rounded-full bg-[#111]" />
              <p className="text-[12px] font-semibold mb-3">Check In</p>
              <div className="mx-auto grid h-[140px] w-[140px] grid-cols-7 grid-rows-7 gap-[2px] rounded-lg bg-white p-2">
                {Array.from({ length: 49 }).map((_, i) => (
                  <span key={i} className={((i * 7 + (i % 5)) % 3 === 0 || i % 8 === 0) ? "bg-[#111]" : "bg-transparent"} />
                ))}
              </div>
              <p className="mt-3 text-[13px] font-bold">Haley Jones</p>
            </div>
          </div>
          <div>
            <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] mb-3">Make Check-In Easy</h2>
            <p className="text-[22px] sm:text-[32px] font-semibold leading-[1.25] mb-6">
              With the Life.Church app, you can just scan your QR code to check your kids into LifeKids!
            </p>
            <PillLink href="/giving/ways">Get the App</PillLink>
          </div>
        </div>
      </section>
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">
            LifeKids FAQs
          </h2>
          <FaqGroups
            groups={[
              {
                title: "Common questions",
                items: [
                  { q: "What will my child learn?", a: "Your child will learn biblical truths in fun and engaging ways. We strive to bring the stories to life through creative activities and interactive discussions so every child comes to love God’s Word and understand how to apply it." },
                  { q: "Will my child make friends?", a: "Absolutely! Our thoughtfully designed environments and lessons help your child grow and connect with kids their age. By attending the same service each week, your child can build lasting relationships with their small group and leaders." },
                  { q: "Will my child be safe?", a: "Your child’s safety is one of our highest priorities: secure check-in, screened and trained volunteers, and age-appropriate classrooms." },
                ],
              },
            ]}
          />
        </div>
      </section>
      <IconBand
        compact
        bg="gray"
        title="Resources for Parents"
        ctas={[
          { label: "For Parents", href: "/kids/parents" },
          { label: "Switch (6th-12th Grade)", href: "/switch", outline: true },
        ]}
      />
    </>
  );
}

const GROUPS = [
  { bg: "#fffbea", fg: "#191a18", title: "Early Childhood", ages: "Birth - 4 years", body: "Introduce your littlest ones to the wonder of God’s Word through age-specific lessons, fun animation, activities, and more.", from: "#fbbf24", to: "#f97316" },
  { bg: "#00b8ec", fg: "#fff", title: "Crosstown", ages: "5 years - Kindergarten", body: "Five-year-olds and kindergartners love Crosstown’s fun music, video teaching, and activities focused on the Bible.", from: "#38bdf8", to: "#2563eb" },
  { bg: "#0a1f4d", fg: "#fff", title: "Konnect", ages: "1st - 3rd Grade", body: "At Konnect, kids in 1st-3rd grade find a place they can have fun and belong with videos featuring the whole Konnect Crew, their favorite songs, and more.", from: "#34d399", to: "#047857" },
  { bg: "#5b2a86", fg: "#fff", title: "Loop", ages: "4th - 6th Grade", body: "Loop is designed to help kids discover who God is and find confidence in who they are.", from: "#c084fc", to: "#6d28d9" },
];

export function KidsWatch() {
  return (
    <>
      <section className="w-full bg-white border-b border-[#f0f0f0] py-4 sm:py-5">
        <div className="lc-container">
          <SearchBar />
        </div>
      </section>
      <PhotoHero
        image={pexels(PX.familyPlay)}
        title="Experience LifeKids Anywhere"
        body="Explore all the fun, biblical lessons your kids watch every weekend in LifeKids."
      />
      {GROUPS.map((g) => (
        <section
          key={g.title}
          className="w-full py-12 sm:py-16"
          style={{ backgroundColor: g.bg, color: g.fg }}
        >
          <div className="lc-container grid grid-cols-1 md:grid-cols-[400px_1fr] gap-8 md:gap-14 items-center max-w-[1000px] mx-auto">
            <div className="w-full max-w-[400px] mx-auto">
              <Cover title={g.title} subtitle={g.ages} from={g.from} to={g.to} />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.2]">{g.title}</h2>
              <p className="text-[20px] sm:text-[24px] mb-3">{g.ages}</p>
              <p className="text-[18px] leading-[1.5] mb-6">{g.body}</p>
              <a
                href="/media"
                className="inline-flex items-center gap-2 rounded-full text-[16px] font-semibold min-h-[44px] px-8 py-[10px]"
                style={{ backgroundColor: g.fg === "#fff" ? "#fff" : "#000", color: g.fg === "#fff" ? "#000" : "#fff" }}
              >
                <PlayCircleIcon className="w-5 h-5" />
                Watch {g.title} Videos
              </a>
            </div>
          </div>
        </section>
      ))}
      <CardGrid
        bg="gray"
        small
        heading="Bible Resources for Your Family"
        cards={[
          { image: pexels(PX.kidsClass, 800), title: "Bible App for Kids", body: "Your kids can interact with the Bible and see it come to life.", cta: { label: "Get the App", href: "https://www.bible.com" } },
          { image: pexels(PX.familyPlay, 800), title: "LifeKids Music", body: "Songs the whole family can sing together.", cta: { label: "Listen", href: "/kids/music" } },
        ]}
        cols={2}
      />
    </>
  );
}

export function ParentsPage() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.familyPlay)}
        align="left"
        title="Your Family Matters to God"
        body={<span className="font-bold text-[22px] sm:text-[32px] leading-[1.25] block">Explore resources and ways to connect with others on the parenting journey.</span>}
      />
      <IconBand
        compact
        bg="white"
        title="Parent With Confidence"
        body={<p>Every family deserves a place where kids love to be, and parents find the support and friendships they need. Whether you’re at home or at church, we’re here to connect you with relationships and resources to help you parent with confidence!</p>}
      />
      <CardGrid
        bg="gray"
        small
        heading="Helpful Parenting Resources"
        cards={[
          { image: pexels(PX.meeting, 800), title: "LC Parents Podcast", body: "Tune into the LC Parents Podcast for open and honest conversations with other parents and professionals about the struggles and victories we experience as parents.", cta: { label: "Listen to Episodes", href: "/tools" } },
          { image: pexels(PX.desk, 800), title: "Articles for Parenting", body: "Check out our library of ideas, tips, and advice from God’s Word written by parents, pastors, and experts who have been there before.", cta: { label: "Start Reading", href: "/tools" } },
        ]}
        cols={2}
      />
      <CardGrid
        bg="white"
        small
        heading="Connect With Other Parents"
        cards={[
          { image: pexels(PX.smallGroup, 800), title: "LC Parents Facebook Group", body: "Become part of an online community of Life.Church parents to share, learn, and grow together.", cta: { label: "Join the Facebook Group", href: "https://www.facebook.com/life.church" } },
          { image: pexels(PX.youthStudy, 800), title: "LifeGroups for Parents", body: "Find a LifeGroup that fits your family’s schedule and start growing in Christ together.", cta: { label: "Find a LifeGroup", href: "/lifegroups/search" } },
        ]}
        cols={2}
      />
      <CardGrid
        bg="gray"
        small
        heading="Bible Resources for Your Family"
        cards={[
          { image: pexels(PX.kidsClass, 800), title: "Bible App for Kids", body: "Your kids can interact with the Bible and see it come to life.", cta: { label: "Get the App", href: "https://www.bible.com" } },
        ]}
        cols={2}
      />
    </>
  );
}

export function KidsParents() {
  return <ParentsPage />;
}

export function KidsMusic() {
  const albums = [
    { title: "Mr. Music’s Sing-Along (Vol. 2)", meta: "2017", from: "#f59e0b", to: "#ef4444" },
    { title: "Mr. Music’s Sing-Along (Vol. 1)", meta: "2015", from: "#22d3ee", to: "#6366f1" },
    { title: "Bible Adventure Worship", meta: "2014", from: "#34d399", to: "#0e7490" },
  ];
  return (
    <>
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="lc-container max-w-[900px] mx-auto text-center">
          <h1 className="text-[36px] sm:text-[64px] font-bold leading-none text-[#191a18] mb-8">
            Sing Along with Mr. Music
          </h1>
          <div className="flex justify-center mb-6">
            <VideoThumb src={pexels(PX.familyPlay, 1000)} label="Mr. Music’s Sing-Along" />
          </div>
          <a href="https://www.youtube.com/user/LifeChurchtv" target="_blank" rel="noopener noreferrer" className="lc-btn-primary-light inline-flex items-center justify-center text-[16px] min-h-[44px] px-8 py-[10px]">
            Watch on YouTube
          </a>
          <ul className="list-none m-0 p-0 mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {albums.map((a) => (
              <li key={a.title}>
                <Cover title={a.title} from={a.from} to={a.to} />
                <p className="mt-3 text-[20px] font-bold text-[#191a18]">{a.title}</p>
                <p className="text-[14px] text-[#777779]">{a.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
