import React from "react";
import {
  CardGrid,
  ColorHero,
  Photo,
  PX,
  VideoThumb,
  pexels,
  FaqGroups,
  IMG,
  IconBand,
  PhotoHero,
  SplitRow,
  IconBadge,
  unsplash,
} from "../section/Blocks";
import { SectionShell } from "../section/SectionShell";
import { LocationPicker } from "../section/LocationPicker";
import Image from "next/image";
import { ChristmasBannerGraphic } from "../Icons";
import { PageForm } from "../PageForm";
import { PhoneMock } from "../giving/GivingParts";
import { PillLink as PillLinkLocal } from "../section/PillLink";
import {
  BabyIcon,
  BookOpenIcon,
  BriefcaseIcon,
  ChatIcon,
  CrossIcon,
  EnvelopeIcon,
  HandshakeIcon,
  HeartIcon,
  LaptopIcon,
  MegaphoneIcon,
  MicIcon,
  PeopleIcon,
  PhoneIcon,
  PinIcon,
  StarIcon,
  QuestionIcon,
} from "../section/Icons";

export function PlainShell({ children }: { children: React.ReactNode }) {
  return <SectionShell>{children}</SectionShell>;
}

/* --------------------------------- /yes --------------------------------- */
export function YesPage() {
  return (
    <>
      <section className="w-full text-white" style={{ backgroundColor: "#8c9a82" }}>
        <div className="lc-container py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-center">
            <svg viewBox="0 0 64 40" className="mx-auto mb-5 h-14 w-24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M8 36h48M32 8v6M14 16l4 4M50 16l-4 4M4 28h8M52 28h8M20 36a12 12 0 0 1 24 0" />
            </svg>
            <h1 className="text-[40px] sm:text-[64px] font-black leading-none mb-6">
              You said yes to Jesus!
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.5] mb-8">
              Watch this video from Pastor Craig Groeschel to discover what your
              decision to follow Jesus means.
            </p>
            <PillLinkLocal href="/tools">Learn How to Get Your Copy</PillLinkLocal>
          </div>
          <div className="flex justify-center">
            <VideoThumb src={pexels(PX.youthOutside, 1000)} label="You Said Yes to Jesus!" />
          </div>
        </div>
      </section>
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="lc-container">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-center text-[#191a18] mb-10">Your Next Steps</h2>
          <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
            {[
              ["Find a LifeGroup", "Find friends who celebrate, support, and encourage you as you follow Jesus every day.", "Search All LifeGroups", "/lifegroups/search"],
              ["Get Baptized", "Baptism is a public way Jesus followers declare their decision to follow Him.", "Learn More About Baptism", "/who-we-are/what-to-expect"],
            ].map(([t, b, c, h]) => (
              <li key={t as string} className="lc-action-card p-6">
                <h3 className="text-[24px] font-bold text-[#191a18] mb-2">{t as string}</h3>
                <p className="text-[18px] leading-[1.5] mb-5">{b as string}</p>
                <a href={h as string} className="lc-btn-primary-light inline-flex items-center justify-center text-[16px] min-h-[44px] px-8 py-[10px]">{c as string}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SplitRow
        bg="white"
        title="Known"
        subtitle="Known is a relational way for you to get to know yourself, others, and our church a little better."
        visual={<Photo src={pexels(PX.smallGroup, 1000)} ratio="aspect-[4/3]" />}
        body={<p>Together, we’ll learn more about the story God is telling in our own lives and at Life.Church.</p>}
        ctas={[{ label: "Find Out More About Known", href: "/lifegroups" }]}
      />
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">
            Common Questions for<br />New Christians
          </h2>
          <FaqGroups
            accent="#191a18"
            groups={[{
              title: "You Said Yes",
              items: [
                { q: "Why does church matter?", a: "Church is an opportunity to make friends, share how God’s working in your life, and practice serving and encouraging others." },
                { q: "How do I read the Bible?", a: "Ask a lot of questions: Who wrote this? Who were they writing to? What genre is this book? What’s happening in this chapter?" },
                { q: "How do I pray?", a: "Prayer is a personal conversation with God, like you would have with a friend or mentor. Take the pressure off and talk with Him openly and honestly." },
              ],
            }]}
          />
        </div>
      </section>
      <SplitRow
        bg="dark"
        reverse
        title="Download the Life.Church App"
        subtitle="With the Life.Church app, you can:"
        visual={<PhoneMock />}
        body={
          <ul className="list-disc pl-5 space-y-1 text-left">
            <li>Watch or listen to Life.Church media on the go</li>
            <li>Get connected to a Life.Church location near you</li>
            <li>Find tools to help you grow spiritually</li>
          </ul>
        }
        ctas={[{ label: "Get the App", href: "/giving/ways" }]}
      />
    </>
  );
}

/* ------------------------------- /serving -------------------------------- */
export function ServingPage() {
  const teams: [string, string, string][] = [
    ["Welcome", "Create a welcoming environment online or in person and help everyone feel comfortable during weekly services.", pexels(PX.meetingHandshake, 900)],
    ["LifeKids", "Help kids birth-6th grade learn about who God is and who they are through age-specific lessons, small groups, and fun.", pexels(PX.kidsClass, 900)],
    ["Operations", "Help people take next steps by managing day-to-day operational needs, events, and details to celebrate people as they grow in their faith.", pexels(PX.desk, 900)],
    ["Tech & Worship", "Serve on stage and behind the scenes to help people connect with God through weekly worship services, social media, and photography.", pexels(PX.concertCrowd, 900)],
    ["Switch", "Be part of leading the next generation. Switch, our student ministry, addresses issues teens face through conversation, friendship, worship, and teaching.", pexels(PX.youthOutside, 900)],
    ["Community", "Help connect people to trusted relationships through LifeGroups and to opportunities to love their neighbors through our Mission Partners.", pexels(PX.smallGroup, 900)],
    ["Central", "Central teams provide support and resources for all Life.Church locations and ministries, equipping the local and global Church.", pexels(PX.laptopTeam, 900)],
    ["Online", "Did you know you can serve digitally with Life.Church Online? Care for our global church family through email, live services, and social media.", pexels(PX.coder, 900)],
  ];
  return (
    <>
      <section className="w-full bg-white pt-14 sm:pt-20">
        <div className="max-w-[900px] mx-auto px-4 text-center">
          <h1 className="text-[40px] sm:text-[64px] font-black leading-none text-[#191a18] mb-5">
            Find Your Fit
          </h1>
          <p className="text-[22px] sm:text-[32px] font-bold leading-[1.25] mb-4">
            Explore in-person or digital serving opportunities.
          </p>
          <p className="text-[18px] sm:text-[20px] leading-[1.5]">
            Life.Church is full of diverse people, and God made each of us to
            serve in different ways. Whether you attend a location or entirely
            online, there’s a role out there for you! And don’t worry, we offer
            specialized training so you can always feel confident each time you
            serve.
          </p>
        </div>
      </section>
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="lc-container">
          <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1100px] mx-auto">
            {teams.map(([t, b, img]) => (
              <li key={t}>
                <div className="relative mb-5">
                  <Photo src={img} ratio="aspect-[16/10]" className="!max-w-none" />
                  <div aria-hidden="true" className="absolute inset-0 rounded-[8px] bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <h2 className="absolute left-5 bottom-4 text-[24px] sm:text-[32px] font-bold text-white drop-shadow">{t}</h2>
                </div>
                <p className="text-[18px] leading-[1.5] mb-4">{b}</p>
                <a href="/contact" className="text-[16px] font-bold text-[#009ecc] hover:underline">
                  Learn More
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[640px] mx-auto px-4 text-center">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-4">
            It’s time to get started!
          </h2>
          <p className="text-[20px] sm:text-[24px] leading-[1.45] mb-8">
            Just tap the button below, fill out your information, and we’ll help
            with the rest.
          </p>
          <PillLinkLocal href="/contact" tone="onLight">Start Serving</PillLinkLocal>
        </div>
      </section>
    </>
  );
}

/* -------------------------------- /tools --------------------------------- */
export function ToolsPage() {
  return (
    <>
      <section className="w-full bg-white pt-14 sm:pt-20">
        <div className="max-w-[760px] mx-auto px-4 text-center">
          <h1 className="text-[40px] sm:text-[64px] font-black leading-none text-[#191a18] mb-5">
            Tools for Growth
          </h1>
          <p className="text-[18px] sm:text-[20px] leading-[1.5]">
            Use these apps and resources to help you seek God during the week.
          </p>
        </div>
      </section>
      <CardGrid
        bg="white"
        accent="#191a18"
        small
        heading="Take your faith deeper"
        cards={[
          { icon: <PhoneIcon className="w-12 h-12" />, title: "Life.Church App", body: "Connect with your location, watch messages, listen to music, give securely, check in, and more.", cta: { label: "Get the App", href: "/giving/ways" } },
          { icon: <BookOpenIcon className="w-12 h-12" />, title: "Bible App", body: "Have the Bible with you wherever you go with this free app for your phone or tablet.", cta: { label: "Get the App", href: "https://www.bible.com" } },
          { icon: <MicIcon className="w-12 h-12" />, title: "Life.Church Podcast", body: "Practical, relevant, and biblical perspectives on topics that matter to you.", cta: { label: "Listen Now", href: "/media" } },
        ]}
      />
      <CardGrid
        bg="gray"
        accent="#191a18"
        small
        heading="Unlock your potential"
        cards={[
          { icon: <MicIcon className="w-12 h-12" />, title: "Craig Groeschel Leadership Podcast", body: "Timely insights from Pastor Craig and his guests to make the most of your leadership potential.", cta: { label: "Listen Now", href: "/media" } },
          { icon: <BookOpenIcon className="w-12 h-12" />, title: "Faith Building Articles", body: "Personal, practical articles with example prayers, spiritual growth tips, and Bible explainers.", cta: { label: "Start Reading", href: "https://finds.life.church" } },
          { icon: <CrossIcon className="w-12 h-12" />, title: "Your Bible Guide", body: "Five steps to help you read and understand the Bible and grow closer to God.", cta: { label: "Learn More", href: "https://finds.life.church/beginners-guide-to-studying-the-bible/" } },
        ]}
      />
      <CardGrid
        bg="white"
        accent="#191a18"
        small
        heading="Build lasting friendships"
        cards={[
          { icon: <PeopleIcon className="w-12 h-12" />, title: "LifeGroups", body: "Become part of a community. Find or start a LifeGroup where you can be real and belong.", cta: { label: "Find a LifeGroup", href: "/lifegroups/search" } },
          { icon: <ChatIcon className="w-12 h-12" />, title: "Known", body: "Get to know others, yourself, and our church in a relational way.", cta: { label: "Get to Know People", href: "/lifegroups" } },
          { icon: <HandshakeIcon className="w-12 h-12" />, title: "Serve at Life.Church", body: "One of the best ways to meet people, develop relationships, and grow as a follower of Christ.", cta: { label: "Find Out More", href: "/serving" } },
        ]}
      />
      <CardGrid
        bg="gray"
        accent="#191a18"
        small
        heading="Lead your family"
        cards={[
          { icon: <BabyIcon className="w-12 h-12" />, title: "LC Parents", body: "Resources and community for parents raising kids to follow Jesus.", cta: { label: "Explore", href: "/kids/parents" } },
          { icon: <BookOpenIcon className="w-12 h-12" />, title: "Bible App for Kids", body: "Bible stories that come to life for your kids.", cta: { label: "Get the App", href: "https://www.bible.com" } },
        ]}
      />
      <CardGrid
        bg="white"
        accent="#191a18"
        small
        heading="Make an impact in your community"
        cards={[
          { icon: <CrossIcon className="w-12 h-12" />, title: "Following Jesus", body: "Conversations about the Kingdom. Discover what it means to follow Jesus and learn to live like Him.", cta: { label: "Get the Study", href: "/lifegroups/resources" } },
          { icon: <MicIcon className="w-12 h-12" />, title: "You’ve Heard It Said Podcast", body: "Honest discussions about the things that matter to you.", cta: { label: "Listen Now", href: "/media" } },
        ]}
      />
    </>
  );
}

/* ------------------------------- /churches ------------------------------- */
export function ChurchesPage() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.stageTalk)}
        title={<>Created for Churches,<br />by Churches</>}
        body="Free sermons, kids curriculum, graphics, and more for churches."
        ctas={[{ label: "Get Free Resources", href: "https://open.life.church" }]}
      />
      <SplitRow
        bg="white"
        plainTitle
        title="Free Resources Just for You"
        visual={<Photo src={pexels(PX.laptopTeam, 1000)} ratio="aspect-[4/3]" />}
        body={<p>From downloadable sermon outlines to complete kids curriculum packages to message series graphics, Life.Church Open Network has thousands of high-quality, easy-to-use resources that will help you reach the people you’re uniquely called to reach.</p>}
        ctas={[{ label: "Explore Open Network", href: "https://open.life.church" }]}
      />
      <CardGrid
        bg="gray"
        small
        heading="Start Here"
        intro="With over 100,000 free resources on Open Network, there’s a lot to choose from. We recommend exploring these resources first."
        cards={[
          { image: pexels(PX.meeting, 800), title: "New Believer Booklet", body: "This book helps new believers learn what their decision to follow Jesus means.", cta: { label: "Download", href: "https://open.life.church" } },
          { image: pexels(PX.desk, 800), title: "Sermon Series Guide", body: "Get a head start creating messages on habits, marriage, anxiety, and more.", cta: { label: "Download", href: "https://open.life.church" } },
          { image: pexels(PX.kidsClass, 800), title: "Kids Curriculum", body: "Save time and money on kids ministry with the free Bible Adventure curriculum.", cta: { label: "Download", href: "https://open.life.church" } },
        ]}
      />
      <SplitRow
        reverse
        bg="white"
        plainTitle
        title="Take Your Church Services Online"
        visual={<Photo src={pexels(PX.coder, 1000)} ratio="aspect-[4/3]" />}
        body={<p>The Church Online Platform is a great way to engage your attenders online and lead them to next steps. The best part? It’s completely free!</p>}
        ctas={[{ label: "Learn More", href: "https://open.life.church" }]}
      />
      <CardGrid
        bg="gray"
        small
        heading="More Free Tools From Life.Church"
        cards={[
          { image: pexels(PX.youthStudy, 800), title: "Bible App From YouVersion", body: "The Bible, free for everyone.", cta: { label: "Get the App", href: "https://www.bible.com" } },
          { image: pexels(PX.creative, 800), title: "Craig Groeschel Leadership Podcast", body: "Leadership insights for your week.", cta: { label: "Listen", href: "/media" } },
          { image: pexels(PX.kidsClass, 800), title: "Bible App for Kids", body: "Bible stories that come to life.", cta: { label: "Get the App", href: "https://www.bible.com" } },
        ]}
      />
    </>
  );
}

/* -------------------------------- /contact ------------------------------- */
export function ContactPage() {
  return (
    <>
      <section className="w-full bg-white pt-14 sm:pt-20">
        <div className="max-w-[900px] mx-auto px-4 text-center">
          <h1 className="text-[40px] sm:text-[72px] font-black leading-none text-[#191a18] mb-6">
            How can we help?
          </h1>
          <p className="text-[20px] sm:text-[24px] leading-[1.45]">
            Thanks for getting in touch with us. We look forward to getting to
            know you better! To get you to the team who can best serve you, here
            are some of the areas we connect people to most frequently.
          </p>
        </div>
      </section>
      <CardGrid
        bg="white"
        accent="#009ecc"
        cards={[
          { icon: <HeartIcon className="w-12 h-12" />, title: "Giving Help", body: "Questions about tithing or where your gifts go? 405-216-7054 · giving@life.church", cta: { label: "Giving FAQ", href: "/giving/faq" } },
          { icon: <BriefcaseIcon className="w-12 h-12" />, title: "Life.Church Careers", body: "Curious about open roles or our culture? careers@life.church", cta: { label: "Explore Careers", href: "/careers" } },
          { icon: <MegaphoneIcon className="w-12 h-12" />, title: "Press Inquiries", body: "Share the nature of your request and the best way to reach you. press@life.church" },
          { icon: <PinIcon className="w-12 h-12" />, title: "Life.Church Locations", body: "Looking for the location nearest you, or have a question for a campus team?", cta: { label: "Find a Location", href: "/locations" } },
          { icon: <BookOpenIcon className="w-12 h-12" />, title: "YouVersion Help", body: "Questions or Bible App issues? We’re eager to hear from you.", cta: { label: "Contact YouVersion", href: "https://www.bible.com" } },
          { icon: <QuestionIcon className="w-12 h-12" />, title: "Something else?", body: "Send us a message below and we’ll point you to the right team." },
        ]}
      />
      <IconBand
        compact
        bg="gray"
        title="Central Offices"
        body={<p>Life.Church Central · 4600 E. 2nd St. · Edmond, OK 73034</p>}
      />
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[560px] mx-auto px-4">
          <h2 className="text-[30px] sm:text-[38px] font-black leading-[1.1] text-[#191a18] mb-6 text-center">Send us a message</h2>
          <PageForm
            fields={[
              { name: "name", label: "Full name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "topic", label: "Topic", type: "select", options: ["Giving", "Careers", "Press", "Locations", "YouVersion", "Other"], required: true },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]}
            submitLabel="Send Message"
            successTitle="Message sent"
          />
        </div>
      </section>
    </>
  );
}

/* ------------------------------- /christmas ------------------------------ */
export function ChristmasPage() {
  return (
    <>
      <section className="relative overflow-hidden w-full text-white" style={{ backgroundColor: "#4a0b10" }}>
        <Image src="/images/red-velvet-bg.jpg" alt="" aria-hidden="true" fill priority unoptimized sizes="100vw" className="object-cover opacity-70" />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(125deg, rgba(60,8,14,0.7), rgba(124,14,24,0.35) 55%, rgba(40,6,12,0.75))" }} />
        <div className="relative z-10 lc-container py-12 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <ChristmasBannerGraphic className="w-[240px] sm:w-[340px] h-auto" />
          </div>
          <div className="text-center">
            <h1 className="text-[32px] sm:text-[40px] font-black leading-none mb-4">DECEMBER 22-24</h1>
            <p className="text-[20px] sm:text-[24px] font-bold leading-[1.3] mb-2">
              Find out when services are happening at your location using the dropdown below!
            </p>
            <p className="text-[13px] italic mb-4">Dates and times vary by location.</p>
            <LocationPicker />
          </div>
        </div>
        <div aria-hidden="true" className="h-4 sm:h-8 w-full" style={{ background: "linear-gradient(90deg,#b8860b,#f3d36b,#b8860b)" }} />
      </section>
      <SplitRow
        bg="white"
        accent="#7e0e18"
        title="A gift you don’t have to earn."
        visual={<IconBadge color="#7e0e18" bg="#fdecee"><StarIcon className="w-28 h-28" /></IconBadge>}
        body={<p>A kid on Christmas morning doesn’t stop to ask if they deserved the gift. They just accept it. That’s exactly how God invites you to experience Christmas. Find a service time, come sing Christmas favorites, and hear a powerful message from Senior Pastor Craig Groeschel.</p>}
        ctas={[{ label: "See Service Times", href: "/locations" }]}
      />
      <SplitRow
        reverse
        bg="gray"
        accent="#7e0e18"
        title="LifeKids tells the Christmas story."
        visual={<IconBadge color="#7e0e18" bg="#fff"><BabyIcon className="w-28 h-28" /></IconBadge>}
        body={<p>LifeKids delivers the Christmas story in a fun, inviting way for every age, birth through 6th grade. Pre-register your kids in advance to make check-in quick and easy.</p>}
        ctas={[{ label: "Pre-Register Your Kids", href: "/kids/what-to-expect" }]}
      />
      <IconBand
        bg="dark"
        icon={<LaptopIcon className="w-16 h-16" />}
        title="Stream from anywhere."
        body={<p>Life.Church Online services run December 22 at 7:00pm CST through December 26 at 3:15pm CST. Invite your family and friends to attend with you!</p>}
        ctas={[{ label: "Life.Church Online", href: "https://live.life.church" }]}
      />
      <IconBand
        bg="white"
        accent="#7e0e18"
        icon={<EnvelopeIcon className="w-16 h-16" />}
        title="Invite a friend."
        body={<p>Think of someone who needs hope this Christmas. There’s no better gift than an invitation to come receive what can’t be found anywhere else.</p>}
        ctas={[{ label: "Invite a Friend", href: "/new" }, { label: "Sign Up to Serve", href: "/serving" }]}
      />
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[30px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">Christmas FAQs</h2>
          <FaqGroups
            accent="#7e0e18"
            groups={[{
              title: "Common questions",
              items: [
                { q: "Can I come to a Christmas service if I don’t normally go to Life.Church?", a: "Yes! Everyone’s welcome. Come as you are." },
                { q: "What can I expect at a Christmas service?", a: "Services last about an hour and include Christmas worship, a message, and a moment to respond." },
              ],
            }]}
          />
        </div>
      </section>
    </>
  );
}

/* --------------------------- /prayer and /new forms ---------------------- */
const CAMPUSES = ["Life.Church Online", "Edmond", "Oklahoma City", "Tulsa area", "Kansas", "Missouri", "Texas", "Other"];

export function PrayerPage() {
  return (
    <>
      <ColorHero bg="#ffba0c" title="Ask for Prayer" body="We’d love to pray with you." />
      <FormSection
        submitLabel="Share Prayer Request"
        successTitle="We’re praying for you"
        fields={[
          { name: "first", label: "Your first name", required: true },
          { name: "last", label: "Your last name", required: true },
          { name: "email", label: "Your email", type: "email", required: true },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "campus", label: "Campus", type: "select", options: CAMPUSES, required: true },
          { name: "request", label: "Please share your prayer request(s) below", type: "textarea", required: true },
        ]}
      />
    </>
  );
}

export function NewHerePage() {
  return (
    <>
      <ColorHero bg="#36d3e8" title="New to Life.Church?" body="Tell us about yourself." />
      <FormSection
        submitLabel="Submit"
        successTitle="Welcome!"
        fields={[
          { name: "first", label: "Your first name", required: true },
          { name: "last", label: "Your last name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "contact", label: "Preferred contact method", type: "select", options: ["Text", "Email", "Call"], required: true },
          { name: "campus", label: "Campus", type: "select", options: CAMPUSES, required: true },
          { name: "comment", label: "Question / comment", type: "textarea" },
        ]}
      />
    </>
  );
}

function FormSection(props: React.ComponentProps<typeof PageForm>) {
  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="max-w-[560px] mx-auto px-4">
        <PageForm {...props} />
      </div>
    </section>
  );
}

/* -------------------------------- legal pages ---------------------------- */
export function LegalPage({
  title,
  subtitle,
  blocks,
}: {
  title: string;
  subtitle: string;
  blocks: { heading: string; body: string }[];
}) {
  return (
    <>
      <ColorHero bg="#2d2d2e" title={title} body={subtitle} />
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[760px] mx-auto px-4 space-y-8">
          {blocks.map((b) => (
            <div key={b.heading}>
              <h2 className="text-[24px] font-bold text-[#191a18] mb-2">{b.heading}</h2>
              <p className="text-[17px] leading-[1.65]">{b.body}</p>
            </div>
          ))}
          <p className="text-[14px] text-[#777779]">
            Sample text for the preview build. Final wording will come from the
            church’s legal team.
          </p>
        </div>
      </section>
    </>
  );
}

