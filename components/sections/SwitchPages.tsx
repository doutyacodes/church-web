import React from "react";
import {
  CardGrid,
  FaqGroups,
  CircleMark,
  Photo,
  PX,
  VideoThumb,
  pexels,
  IconBand,
  PhotoHero,
  SplitRow,
} from "../section/Blocks";
import { SectionShell } from "../section/SectionShell";
import { ParentsPage } from "./KidsPages";
import {
} from "../section/Icons";

const ACCENT = "#191a18";
const TABS = [
  { label: "What Is Switch?", href: "/switch" },
  { label: "Join the Movement", href: "/switch/get-involved" },
  { label: "For Parents", href: "/switch/parents" },
];

export function SwitchShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="Switch" tabs={TABS} accent={ACCENT} tint="#f6f6f6">
      {children}
    </SectionShell>
  );
}

export function SwitchAbout() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.concertCrowd)}
        align="left"
        badge={
          <CircleMark>
            <svg viewBox="0 0 48 48" className="h-14 w-14" fill="currentColor" aria-hidden="true">
              <path d="M10 18h28v5H10zM10 27h28v5H10z" />
              <path d="M14 11h20v4H14zM14 35h20v4H14z" opacity=".55" />
            </svg>
          </CircleMark>
        }
        title="Switch is the youth ministry of Life.Church for 6th-12th grade students."
      />

      <SplitRow
        reverse
        bg="white"
        title="Leading students to become fully devoted followers of Christ."
        visual={
          <VideoThumb
            src={pexels(PX.youthStudy, 1000)}
            label="What Switch Can Mean for Your Student"
          />
        }
        body={
          <p>
            We’re committed to seeing students discover who Jesus says they are,
            find a place to belong, and understand how to use their gifts to
            make a difference in the world.
          </p>
        }
      />

      <IconBand
        bg="gray"
        title="What to Expect"
        body={
          <p>
            Switch meets on Wednesday nights from 7:00-8:30pm. We create a space
            where every student can belong, even before they believe. At a
            Switch experience, you can expect:
          </p>
        }
      />
      <SplitRow
        bg="gray"
        title="Worship"
        subtitle="Weekly time to bring us closer to Jesus and recenter on what matters most."
        visual={<Photo src={pexels(PX.concertCrowd, 1000)} ratio="aspect-[568/445]" />}
        body={
          <p>
            Before anything else, we want to show our students what it looks
            like to pause during the busyness of life and direct their attention
            to the God who is always with them.
          </p>
        }
      />
      <SplitRow
        reverse
        bg="gray"
        title="Message"
        subtitle="Truth from God’s Word contextualized for our culture."
        visual={<Photo src={pexels(PX.youthStudy, 1000)} ratio="aspect-[568/404]" />}
        body={
          <p>
            In every message, students hear biblical truth about who God is, who
            they are, what following Jesus is really like, and how they can make
            a difference in the world.
          </p>
        }
      />
      <SplitRow
        bg="gray"
        title="Small Groups"
        subtitle="Life change happens best in the context of relationships."
        visual={<Photo src={pexels(PX.handsTogether, 1000)} ratio="aspect-square" />}
        body={
          <p>
            Every student is placed in a small group of their peers and an adult
            leader who is passionate about investing in the next generation.
            These groups process life, faith, and following Jesus together.
          </p>
        }
      />

      <CardGrid
        bg="white"
        accent={ACCENT}
        heading="More from Switch"
        intro="Following Jesus is more than a Wednesday night experience. It’s an every day, every moment lifestyle. Check out these resources created just for students!"
        cards={[
          { image: pexels(PX.youthOutside, 800), title: "Switch YouTube Channel", body: "Learn how to start conversations about faith with your friends, understand the Bible, and follow Jesus when the world around you feels crazy.", cta: { label: "Subscribe on YouTube", href: "https://www.youtube.com/user/LifeChurchtv" } },
          { image: pexels(PX.audience, 800), title: "Switch Bible Plans", body: "One of the biggest game changers in building a faith that lasts is learning to read the Bible for yourself. Start a Switch Bible Plan today!", cta: { label: "View Bible Plans", href: "https://www.bible.com" } },
          { image: pexels(PX.concertCrowd, 800), title: "Switch on Social Media", body: "Of all the things that could end up in your feed, make sure you see reminders of what’s true and encouragement about how God sees you.", cta: { label: "Follow Switch", href: "https://instagram.com/life.church" } },
        ]}
      />

      <IconBand
        bg="dark"
        title="Get Involved at Switch"
        ctas={[{ label: "Learn How", href: "/switch/get-involved" }]}
      />
    </>
  );
}

export function SwitchInvolved() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.concertCrowd)}
        title="Join the Movement"
        body="Discover all the ways to get involved with Switch."
      />
      <IconBand bg="white" title="For Students" />
      <SplitRow
        reverse
        bg="gray"
        title="Make Friends at Switch"
        visual={<Photo src={pexels(PX.youthStudy, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Switch is for 6th-12th grade students to come and experience Jesus! Most Switch experiences happen on Wednesday nights at Life.Church locations from 7:00-8:30pm. If you’re at a portable Life.Church location, connect with your Youth Pastor to find out about City Groups.</p>}
        ctas={[{ label: "Find a Location", href: "/locations" }]}
      />
      <SplitRow
        bg="gray"
        title="Make a Difference as a Student Leader"
        visual={<Photo src={pexels(PX.handsTogether, 1000)} ratio="aspect-[568/420]" />}
        body={<p>You have gifts and abilities from God that can make a difference in the world. Ready to get started? Students 6th grade and up can serve in the church on the weekend.</p>}
        ctas={[{ label: "Sign Up to Serve", href: "/serving" }]}
      />
      <SplitRow
        reverse
        bg="gray"
        title="Make an Impact After You Graduate"
        visual={<Photo src={pexels(PX.desk, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Want to keep developing spiritually while growing personally and professionally? A Life.Church Internship might be for you! You’ll discover how you can use your gifts to honor God and serve people wherever you go.</p>}
        ctas={[{ label: "Learn About Internships", href: "/careers/internships" }]}
      />
      <IconBand bg="gray" title="Invest in the Next Generation" />
      <SplitRow
        bg="gray"
        title="Volunteer as a Switch Leader"
        visual={<Photo src={pexels(PX.smallGroup, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Are you an adult who’s passionate about investing in the next generation? Switch is for you! There are many ways you can use your gifts to impact students on Wednesday nights and throughout the week.</p>}
        ctas={[{ label: "Sign Up to Serve", href: "/serving" }]}
      />
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[36px] sm:text-[64px] font-black leading-none text-[#191a18] mb-10 text-center">Switch FAQs</h2>
          <FaqGroups
            groups={[{
              title: "Common questions",
              items: [
                { q: "Can my student with special needs attend Switch?", a: "Absolutely. Every student belongs at Switch. Talk with your campus Youth Pastor so we can make sure your student has a great experience." },
                { q: "Can my student bring a friend?", a: "Of course! Friends are always welcome, even if they’re new to church." },
                { q: "Are Switch leaders screened?", a: "Yes. Every leader goes through screening and training." },
              ],
            }]}
          />
        </div>
      </section>
      <IconBand
        bg="dark"
        title="Hey, parents! We have resources for you."
        ctas={[{ label: "For Parents", href: "/switch/parents" }]}
      />
    </>
  );
}

export function SwitchParents() {
  return <ParentsPage />;
}
