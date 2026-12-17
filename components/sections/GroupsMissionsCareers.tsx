import React from "react";
import {
  CardGrid,
  FaqGroups,
  Photo,
  PX,
  VideoThumb,
  pexels,
  IMG,
  IconBand,
  PhotoHero,
  SplitRow,
  unsplash,
} from "../section/Blocks";
import { SectionShell } from "../section/SectionShell";
import { PageForm } from "../PageForm";
import { GroupSearch } from "./GroupSearch";
import {
  BriefcaseIcon,
  CalendarIcon,
  ChatIcon,
  GlobeIcon,
  PeopleIcon,
  SearchIcon,
  StarIcon,
  UserPlusIcon,
  PinIcon,
  LaptopIcon,
} from "../section/Icons";

/* ---------------------------------- LifeGroups --------------------------------- */

const LG = "#191a18";
const LG_TABS = [
  { label: "About LifeGroups", href: "/lifegroups" },
  { label: "Resources", href: "/lifegroups/resources" },
  { label: "Find a LifeGroup", href: "/lifegroups/search" },
];

export function LifeGroupsShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="LifeGroups" tabs={LG_TABS} accent={LG} tint="#f6f6f6">
      {children}
    </SectionShell>
  );
}

export function LifeGroupsAbout() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.smallGroup)}
        align="left"
        title="Find your people."
        body="You were designed by God to live in community. Now is the perfect time to join a LifeGroup, where you can be real and belong."
        ctas={[
          { label: "Search for a LifeGroup", href: "/lifegroups/search", icon: <SearchIcon className="w-5 h-5" /> },
          { label: "Lead a LifeGroup", href: "#lead", outline: true },
        ]}
      />
      <SplitRow
        reverse
        bg="white"
        title="Life Is Better Together"
        visual={<VideoThumb src={pexels(PX.youthStudy, 1000)} label="Life Is Better Together" />}
        body={<p>LifeGroups create a space for people to intentionally share their lives with others, grow spiritually together, and encourage each other through the highs and lows of life.</p>}
        ctas={[{ label: "Learn More", href: "/lifegroups/search" }]}
      />
      <IconBand
        compact
        bg="gray"
        title={<>Connect With Someone<br />Who Gets You</>}
        body={<p>Navigating the highs and lows of life is easier when you know someone who’s been there. When you find a mentor, you’ll connect with someone who walks with you, encourages you, and shares wisdom from their own story.</p>}
        ctas={[{ label: "Find a Mentor", href: "/lifegroups/search" }]}
      />
      <section id="lead" className="w-full bg-white py-14 sm:py-20 scroll-mt-24">
        <div className="lc-container">
          <div className="max-w-[640px] mx-auto text-center mb-10">
            <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.25] text-[#191a18] mb-3">
              Interested in starting a LifeGroup?
            </h2>
            <p className="text-[18px] sm:text-[20px] leading-[1.5]">
              It’s easy to start a new group, and we’re with you every step of the way.
            </p>
          </div>
          <ol className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["Step 1", "Fill out the Volunteer Application to start the process of becoming a LifeGroup Leader.", <UserPlusIcon key="a" className="w-12 h-12" />],
              ["Step 2", "Your Community Team will connect with you to help you prepare to lead your group.", <ChatIcon key="b" className="w-12 h-12" />],
              ["Step 3", "Invite people to join your group and start meeting!", <CalendarIcon key="c" className="w-12 h-12" />],
            ].map(([t, b, icon]) => (
              <li key={t as string} className="lc-action-card p-6">
                <div className="mb-3 text-[#191a18]">{icon}</div>
                <h3 className="text-[24px] font-bold text-[#191a18] mb-2">{t as string}</h3>
                <p className="text-[16px] leading-[1.5]">{b as string}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">LifeGroups FAQs</h2>
          <FaqGroups
            accent={LG}
            groups={[{
              title: "Common questions",
              items: [
                { q: "What exactly is a LifeGroup?", a: "A space for people to intentionally share their lives with others, grow spiritually together, and encourage each other. Leaders choose how often the group meets and its focus. Groups gather in homes, coffee shops, online, or through the Bible App." },
                { q: "How do I join a LifeGroup?", a: "Give yourself a high five for taking the step! Visit the Get Connected area at any Life.Church location, or search for a group online and send a request." },
              ],
            }]}
          />
        </div>
      </section>
      <IconBand
        compact
        bg="white"
        title="Still have questions?"
        ctas={[{ label: "Connect With Our Team", href: "/contact" }]}
      />
    </>
  );
}

export function LifeGroupsResources() {
  return (
    <>
      <PhotoHero
        image={pexels(PX.smallGroup)}
        title="LifeGroup Resources"
      />
      <IconBand
        bg="white"
        compact
        title="Talk It Over"
        body={<p>You can lead a great discussion about this week’s message using our weekly Talk It Over guide. Plus, your group can follow along, too!</p>}
        ctas={[{ label: "View Current Talk It Over", href: "/media" }]}
      />
      <SplitRow
        reverse
        bg="gray"
        title="Following Jesus"
        subtitle="Conversations About the Kingdom"
        visual={<Photo src={pexels(PX.youthStudy, 1000)} ratio="aspect-[550/420]" />}
        body={<p>We’ve created a guided journey to help you follow Jesus with others. Together, you’ll discover what it means to follow Jesus and learn to live like Him.</p>}
        ctas={[{ label: "Get the Study", href: "/tools" }]}
      />
      <CardGrid
        bg="white"
        small
        heading="LifeGroup Content and Resources"
        cards={[
          { image: pexels(PX.smallGroup, 800), title: "Weekly Discussion Guides", body: "Everything you need to talk about this week’s message.", cta: { label: "View All", href: "/media" } },
          { image: pexels(PX.youthStudy, 800), title: "Bible Studies", body: "Guided studies to go deeper together.", cta: { label: "View All", href: "/media" } },
          { image: pexels(PX.meeting, 800), title: "Community Ideas", body: "Fresh ways to connect beyond the weekly meeting.", cta: { label: "View All", href: "/media" } },
        ]}
      />
      <CardGrid
        bg="gray"
        small
        heading="LifeGroup Leader Resources"
        cards={[
          { image: pexels(PX.desk, 800), title: "Most Recent LifeGroup Leader Resources", body: "The latest resources made just for LifeGroup leaders.", cta: { label: "Leader Login", href: "/contact" } },
          { image: pexels(PX.laptopTeam, 800), title: "Development Tools for LifeGroup Leaders", body: "Tools to help you grow as a leader.", cta: { label: "Explore", href: "/contact" } },
          { image: pexels(PX.mentor, 800), title: "Tips and Ideas for Leading Your LifeGroup", body: "Practical ideas for leading well.", cta: { label: "Explore", href: "/contact" } },
        ]}
      />
      <IconBand compact bg="white" title="Have a Question?" ctas={[{ label: "Connect With Our Team", href: "/contact" }]} />
    </>
  );
}

export function LifeGroupsSearch() {
  return (
    <>
      <section className="w-full bg-white pt-10 sm:pt-14 pb-4">
        <div className="lc-container">
          <h1 className="text-[28px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-6">
            Find a LifeGroup
          </h1>
          <GroupSearch />
        </div>
      </section>
    </>
  );
}

/* ----------------------------------- Missions ---------------------------------- */

const MS = "#191a18";
const MS_TABS = [
  { label: "About Missions", href: "/missions" },
  { label: "Global Missions", href: "/missions/global" },
  { label: "Local Missions", href: "/missions/local" },
  { label: "Missions Update", href: "/missions/update" },
];

export function MissionsShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="Missions" tabs={MS_TABS} accent={MS} tint="#f6f6f6">
      {children}
    </SectionShell>
  );
}

export function MissionsAbout() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.kidsSmiling)}
        align="left"
        title="Bringing hope and healing to people everywhere."
      />
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="lc-container">
          <div className="max-w-[860px] mx-auto text-center mb-12">
            <h2 className="text-[36px] sm:text-[64px] font-black leading-none text-[#191a18] mb-6">
              Our Approach<br />to Missions
            </h2>
            <p className="text-[18px] sm:text-[20px] leading-[1.5] mb-4">
              We’re dedicated to bringing hope and healing to people everywhere by
              caring for their physical, spiritual, and relational needs, just
              like Jesus did. We support strategically selected organizations in
              our communities and around the world to partner with God in the
              work He’s already doing.
            </p>
            <p className="text-[18px] sm:text-[20px] leading-[1.5]">
              With your help, we can reach people of every age, location, and
              language for Christ.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[740px] mx-auto">
            {[
              ["Local Missions", "By investing in Local Mission Partners, we help empower our communities, strengthen families, and stand against injustice.", "About Local Missions", "/missions/local", pexels(PX.meeting, 900), "rgba(217,103,74,0.82)", <PinIcon key="p" className="w-8 h-8" />],
              ["Global Missions", "We’re committed to translating the Bible, helping communities access clean water, rescuing victims of human trafficking, and more.", "About Global Missions", "/missions/global", pexels(PX.handsTogether, 900), "rgba(52,81,126,0.85)", <GlobeIcon key="g" className="w-8 h-8" />],
            ].map(([t, b, c, h, img, tint, icon]) => (
              <div key={t as string} className="lc-action-card overflow-hidden flex flex-col">
                <div className="relative aspect-[2/1] w-full">
                  <Photo src={img as string} ratio="aspect-[2/1]" className="!max-w-none !rounded-none" />
                  <div className="absolute inset-0 flex items-center justify-center gap-2 text-white" style={{ backgroundColor: tint as string }}>
                    {icon}
                    <span className="text-[28px] font-light">{t as string}</span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[22px] font-bold text-[#191a18] mb-2">{t as string}</h3>
                  <p className="text-[16px] leading-[1.5] mb-5 flex-1">{b as string}</p>
                  <a href={h as string} className="text-[16px] font-bold text-[#009ecc] hover:underline">{c as string}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-[#f6f6f6] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[32px] sm:text-[40px] font-black leading-[1.1] text-[#191a18] mb-8 text-center">Missions FAQs</h2>
          <FaqGroups
            accent={MS}
            groups={[{
              title: "Common questions",
              items: [
                { q: "Which causes does Life.Church support?", a: "Locally: homelessness and food insecurity, local schools, foster care and adoption, prison ministry, addiction recovery, and immigrants and refugees. Globally: Bible translation, clean water, rescuing victims of human trafficking, and more." },
                { q: "How can I get involved?", a: "Volunteer with a Local Mission Partner, give to Local & Global Missions, sign up for missions email updates, and join us in prayer." },
                { q: "How will being part of missions build my faith?", a: "Following Jesus’ example helps us live more like Him. When you use your time, talents, and resources to show God’s love, it impacts the people around you, and it impacts you, too." },
              ],
            }]}
          />
        </div>
      </section>
      <SplitRow
        bg="white"
        reverse
        title="Get Monthly Missions Updates in Your Inbox"
        visual={
          <div className="w-full max-w-[460px]">
            <PageForm
              fields={[{ name: "email", label: "Enter your email to receive inspiring stories", type: "email", required: true }]}
              submitLabel="Missions Update"
              successTitle="You’re subscribed"
            />
          </div>
        }
        body={<p>Hear stories from our Local and Global Mission Partners and see what God is doing through your generosity.</p>}
      />
    </>
  );
}

export function MissionsGlobal() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.kidsSmiling)}
        align="left"
        title="Every person in the world matters."
      />
      <IconBand
        bg="white"
        compact
        title="Through our Global Partners, we’re bringing hope and healing to people everywhere."
      />
      <SplitRow
        bg="white"
        plainTitle
        title="Translating the Bible Into Every Language"
        visual={<Photo src={pexels(PX.youthStudy, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Languages without a full translation of the Bible are still waiting to hear God’s Word. Together with our partners, we’re helping make it available to people in the language they know best.</p>}
      />
      <SplitRow
        reverse
        bg="white"
        plainTitle
        title="Caring for People in Crisis, Survivors and Families"
        visual={<Photo src={pexels(PX.handsTogether, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Survivors of human trafficking and families facing crisis find safety, care, and a path forward through the partners we support.</p>}
      />
      <SplitRow
        bg="white"
        plainTitle
        title="Equipping Churches to Transform Communities"
        visual={<Photo src={pexels(PX.meeting, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Abolishing extreme poverty and strengthening local churches so that lasting change comes from within each community.</p>}
      />
      <IconBand
        bg="gray"
        title="We’re Better Together"
        body={<p>We invest in partnerships with organizations that share our heart for reaching people with the love of Jesus.</p>}
      />
      <IconBand
        compact
        bg="white"
        title="With your help, we’re sharing the hope of Jesus around the world."
        body={<p>Life.Church is committed to translating the Bible, providing clean water, and rescuing victims of trafficking.</p>}
      />
      <IconBand
        bg="dark"
        title="Be a Light in Your Community"
        body={<p>Show God’s love where you live through a Local Mission Partner.</p>}
        ctas={[{ label: "Local Missions", href: "/missions/local" }]}
      />
    </>
  );
}

export function MissionsLocal() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.volunteer)}
        align="left"
        title="Love your neighbor."
      />
      <IconBand
        bg="white"
        title="Jesus calls us to love our neighbors."
        body={<p>Local Mission Partners are transforming our cities by caring for the needs right around us.</p>}
      />
      <SplitRow
        reverse
        bg="gray"
        title="Serve With a Local Partner"
        visual={<Photo src={pexels(PX.meeting, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Find the right place to serve with a Local Mission Partner, and walk alongside others who share your heart for your city.</p>}
        ctas={[{ label: "Start Serving", href: "/serving" }]}
      />
      <IconBand bg="white" title="Meet Our National Partners" />
      <CardGrid
        bg="gray"
        small
        heading="Resources"
        cards={[
          { image: pexels(PX.youthStudy, 800), title: "You’ve Heard It Said Podcast", body: "Honest discussions about the things that matter to you.", cta: { label: "Listen Now", href: "/media" } },
          { image: pexels(PX.smallGroup, 800), title: "Following Jesus", body: "Conversations about the Kingdom.", cta: { label: "Get the Study", href: "/tools" } },
          { image: pexels(PX.desk, 800), title: "Serving Guide", body: "Ways to serve near you.", cta: { label: "Learn More", href: "/serving" } },
        ]}
      />
      <IconBand
        compact
        bg="white"
        title="With your help, we’re sharing the hope of Jesus in our communities."
      />
      <IconBand
        bg="dark"
        title="Reaching People for Christ Around the World"
        body={<p>With your help, we’re eradicating the barriers that keep people from hearing the good news.</p>}
        ctas={[{ label: "Global Missions", href: "/missions/global" }]}
      />
    </>
  );
}

export function MissionsUpdate() {
  const posts = [
    ["September 2026", "Kim, Ken, and Brenda serve in a new volunteer role called a Local Missions Coach, which is all about helping people find the right place to serve with a Local Mission Partner, and then walk alongside them once they do. Learn more about the way they’re making an impact."],
    ["August 2026", "Sean walked eight miles alone on a hot day to reach a partner organization he believed in. Read what happened next and how his story is inspiring others to get involved."],
    ["July 2026", "See how clean-water projects with our Global Partners are changing daily life for entire villages."],
  ];
  return (
    <>
      <section className="w-full bg-white pt-14 sm:pt-20">
        <div className="max-w-[820px] mx-auto px-4 text-center">
          <h1 className="text-[40px] sm:text-[64px] font-black leading-none text-[#191a18] mb-5">Missions Update</h1>
          <p className="text-[20px] sm:text-[24px] leading-[1.45]">
            Discover inspiring stories from our mission partners and learn about how you can get involved with Local &amp; Global Missions at Life.Church.
          </p>
        </div>
      </section>
      <section className="w-full bg-white py-12 sm:py-16">
        <ul className="list-none m-0 p-0 max-w-[820px] mx-auto px-4 space-y-6">
          {posts.map(([d, t]) => (
            <li key={d} className="lc-action-card p-6">
              <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#777779] mb-1">Missions Update</p>
              <h2 className="text-[24px] font-bold text-[#191a18] mb-3">{d}</h2>
              <p className="text-[17px] leading-[1.55] mb-4">{t}</p>
              <a href="/missions" className="text-[16px] font-bold text-[#009ecc] hover:underline">Read More</a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ----------------------------------- Careers ----------------------------------- */

const CR_TABS = [
  { label: "Find Your Role", href: "/careers/find-a-role" },
  { label: "Learn About Internships", href: "/careers/internships" },
];

export function CareersShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell>
      {children}
    </SectionShell>
  );
}

export function CareersHome() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.office)}
        align="left"
        badge={<span className="text-[24px] sm:text-[32px] font-bold">Life.Church Careers</span>}
        title="Turn your passion into purpose."
        ctas={CR_TABS.map((t, i) => ({ label: t.label, href: t.href, outline: i > 0 }))}
      />
      <IconBand
        compact
        bg="white"
        title="Make an impact with your work."
        body={<p>Our mission at Life.Church is to lead people to become fully devoted followers of Christ. We hope this is where your skills, talents, and passions meet. God is telling a story here, and you can be part of it.</p>}
        ctas={[{ label: "Learn About Life.Church", href: "/who-we-are" }]}
      />
      <SplitRow
        bg="gray"
        plainTitle
        title="We believe a job is something you do. A calling is who you are."
        visual={<Photo src={pexels(PX.teamHuddle, 1000)} ratio="aspect-[4/3]" />}
        body={<p>God calls people from a wide range of backgrounds to work at Life.Church, but He has us all here for one reason: to lead people to become fully devoted followers of Christ.</p>}
        ctas={[
          { label: "Explore Open Roles", href: "/careers/find-a-role" },
          { label: "Learn About Our Culture", href: "/careers/culture", outline: true },
        ]}
      />
      <IconBand
        compact
        bg="white"
        title="Be Part of the Talent Community"
        body={<p>The Talent Community is your inside look at Life.Church and YouVersion. Get updates on open roles, learn more about our culture, and explore the latest developments from our teams.</p>}
        ctas={[{ label: "Get Connected", href: "/contact" }]}
      />
      <IconBand
        compact
        bg="gray"
        title="Still exploring?"
        body={<p>No problem! You can learn more about us, our values, and how we care for our team. Or, if you’re ready, you can check out our open roles below.</p>}
        ctas={[{ label: "Find Your Role", href: "/careers/find-a-role" }]}
      />
    </>
  );
}

export function CareersRoles() {
  const roles = [
    { icon: <PeopleIcon className="w-12 h-12" />, title: "Campus Ministry", body: "Lead teams and care for people at one of our locations." },
    { icon: <LaptopIcon className="w-12 h-12" />, title: "Technology", body: "Build the apps and tools the church uses every day." },
    { icon: <StarIcon className="w-12 h-12" />, title: "Creative & Media", body: "Design, video, and storytelling for millions of viewers." },
    { icon: <BriefcaseIcon className="w-12 h-12" />, title: "Operations", body: "Finance, people, and facilities that keep everything running." },
  ];
  return (
    <>
      <PhotoHero image={unsplash(IMG.laptops)} title="Find your role." body="Explore open roles across Life.Church and YouVersion." />
      <CardGrid bg="white" cols={4} heading="Where you could fit" cards={roles} />
    </>
  );
}

export function CareersCulture() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.handshake)}
        align="left"
        badge={<span className="text-[22px] sm:text-[32px] font-bold">Our Mission</span>}
        title="To lead people to become fully devoted followers of Christ."
      />
      <IconBand
        compact
        bg="white"
        title="It’s been our mission since we started."
      />
      <SplitRow
        reverse
        bg="gray"
        plainTitle
        title="Our values build our culture."
        visual={<Photo src={pexels(PX.teamHuddle, 1000)} ratio="aspect-[568/420]" />}
        body={<p>We will honor Christ and His Word, treasure people, be generous, and do whatever it takes to reach people for Christ.</p>}
      />
      <SplitRow
        bg="white"
        plainTitle
        title="“There’s so much passion and intention in everything we do.”"
        visual={<Photo src={pexels(PX.creative, 800)} ratio="aspect-square" className="max-w-[475px]" />}
        body={<p>Hear from team members about what it’s like to work at Life.Church.</p>}
      />
      <SplitRow
        reverse
        bg="gray"
        plainTitle
        title="Every story matters."
        visual={<Photo src={pexels(PX.meetingHandshake, 1000)} ratio="aspect-[568/420]" />}
        body={<p>Every role plays a part in helping people meet Jesus, and every person on our team has a story worth celebrating.</p>}
      />
      <SplitRow
        bg="white"
        plainTitle
        title="One of the best places to work."
        visual={<Photo src={pexels(PX.laptopTeam, 800)} ratio="aspect-square" className="max-w-[450px]" />}
        body={<p>Great benefits, generous time off, and a team that prays for each other.</p>}
      />
      <IconBand
        compact
        bg="gray"
        title="Still exploring?"
        ctas={[{ label: "Find Your Role", href: "/careers/find-a-role" }]}
      />
    </>
  );
}

export function CareersInternships() {
  return (
    <>
      <PhotoHero
        image={unsplash(IMG.steps)}
        align="left"
        badge={<span className="text-[22px] sm:text-[32px] font-bold">Life.Church Careers</span>}
        title="Internships"
      />
      <SplitRow
        reverse
        bg="white"
        plainTitle
        title="What is the Life.Church Internship?"
        visual={<VideoThumb src={pexels(PX.youthStudy, 1000)} label="Life.Church Internships" />}
        body={<p>A Life.Church internship helps you discover how to use your gifts to honor God and serve people wherever you go, while growing spiritually and professionally.</p>}
      />
      <CardGrid
        bg="gray"
        cols={2}
        cards={[
          { image: pexels(PX.smallGroup, 800), title: "Campus Internships", body: "Serve on a campus team and learn what it takes to lead a local church.", cta: { label: "Learn More", href: "/careers/find-a-role" } },
          { image: pexels(PX.laptopTeam, 800), title: "Central Internships", body: "Join a central team that supports every campus and ministry.", cta: { label: "Learn More", href: "/careers/find-a-role" } },
        ]}
      />
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.25] text-[#191a18] mb-8 text-center">Internships FAQ</h2>
          <FaqGroups
            groups={[{
              title: "Common questions",
              items: [
                { q: "How long is the internship?", a: "Most internships run for one academic term. Specific dates are listed with each opening." },
                { q: "Are internships paid?", a: "Many are. Compensation details are listed with each role." },
                { q: "Who can apply?", a: "Students and recent graduates who love Jesus and want to grow in their calling." },
              ],
            }]}
          />
        </div>
      </section>
    </>
  );
}
