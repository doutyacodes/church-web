import React from "react";
import {
  CardGrid,
  Cover,
  IconBadge,
  IconBand,
  PhotoHero,
  SplitRow,
  unsplash,
} from "../section/Blocks";
import {
  BriefcaseIcon,
  DownloadBoxIcon,
  HeadphonesIcon,
  MixerIcon,
  MusicIcon,
  ShirtIcon,
} from "../section/Icons";
import { Platforms, SignupBand } from "./WorshipShell";
import { AlbumsGrid } from "./AlbumsGrid";

const HANDS = unsplash("1438232992991-995b7058bbb3");
const STAGE = unsplash("1516450360452-9312f5e86fc7");
const PHONE = unsplash("1501281668745-f7f57925c3b4");

/** /worship – What Is Worship? */
export function WhatIsWorship() {
  return (
    <>
      <PhotoHero
        image={HANDS}
        title={
          <>
            Worship isn’t just the songs we sing.
            <br />
            It’s our way of life.
          </>
        }
        body="There’s power and energy when we let go of distractions and focus on God together. When we gather at church, we sing songs that honor God for who He is and what He’s done."
        ctas={[{ label: "Explore Music", href: "/worship/albums", chevron: true }]}
      />

      <CardGrid
        bg="white"
        cols={2}
        heading="Meet our worship collectives."
        intro="Two collectives of worship pastors write and release music for our church. You can listen to all of it on your favorite digital platform."
        cards={[
          {
            icon: <MusicIcon className="w-14 h-14" />,
            title: "Life.Church Worship",
            body: "Anthems that capture what God is doing in our church and tell the story of how He is moving.",
            cta: { label: "Listen Now", href: "/worship/lcworship" },
          },
          {
            icon: <HeadphonesIcon className="w-14 h-14" />,
            title: "Life.Church Switch",
            body: "Modern music that encourages listeners to pursue a relationship with Jesus.",
            cta: { label: "Listen Now", href: "/worship/lcswitch" },
          },
        ]}
      />

      <SplitRow
        bg="gray"
        visual={
          <IconBadge bg="#e9e9e9">
            <MixerIcon className="w-[96px] h-[96px] sm:w-[120px] sm:h-[120px]" />
          </IconBadge>
        }
        title="Serve on the Tech & Worship Team at your location."
        body={
          <p>
            When you serve with the Tech & Worship Team, you help create an
            environment for people to be in God’s presence. No matter your skill
            level, there’s a spot for you.
          </p>
        }
        ctas={[{ label: "See Serving Opportunities", href: "/serving" }]}
      />

      <SplitRow
        reverse
        visual={
          <IconBadge bg="#f0f0f0">
            <BriefcaseIcon className="w-[96px] h-[96px] sm:w-[120px] sm:h-[120px]" />
          </IconBadge>
        }
        title="Feel called to work in ministry?"
        body={
          <p>
            We’re hiring worship pastors at Life.Church locations. God is
            telling a story here, and you have a part to play.
          </p>
        }
        ctas={[{ label: "Find an Open Role", href: "/careers" }]}
      />

      <IconBand
        bg="dark"
        icon={<DownloadBoxIcon className="w-16 h-16" />}
        title="Get free worship resources for your church."
        body={
          <>
            <p>
              Download free resources and support material for music from
              Life.Church Worship, Switch, and our partners on Open Network.
            </p>
            <p>
              From ProPresenter slides, lyrics, chord charts, and album art,
              you’ll find everything your ministry needs to lead others in
              worship to God.
            </p>
          </>
        }
        ctas={[{ label: "Get Free Resources", href: "/churches" }]}
      />
    </>
  );
}

/** /worship/lcswitch */
export function SwitchPage() {
  return (
    <>
      <PhotoHero
        image={PHONE}
        title="Simple"
        body="The newest release from Life.Church Switch."
        ctas={[{ label: "Listen Now", href: "https://open.spotify.com", chevron: true }]}
      />

      <IconBand
        bg="white"
        title="Available Everywhere"
        body={<Platforms />}
      />

      <IconBand
        bg="gray"
        icon={<HeadphonesIcon className="w-16 h-16" />}
        title="About Life.Church Switch"
        body={
          <p>
            Life.Church Switch is a collective of worship pastors from
            Life.Church, a multi-site church with a mission to lead people to
            become fully devoted followers of Christ. They’re passionate about
            creating modern music that encourages listeners to pursue a
            relationship with Jesus.
          </p>
        }
      />

      <SignupBand
        title="Stay in the know"
        body="Get updates about new releases, events, and much more. Subscribe with your email."
      />
    </>
  );
}

/** /worship/lcworship */
export function LcWorshipPage() {
  return (
    <>
      <PhotoHero
        image={STAGE}
        title="New Worship Music"
        body="Five songs from The Way album are now available in Spanish! God is worthy of all our praise, in every language."
        ctas={[{ label: "Listen Now", href: "https://open.spotify.com", chevron: true }]}
      />

      <SplitRow
        bg="white"
        visual={
          <div className="w-full max-w-[320px]">
            <Cover title="The Way" subtitle="Life.Church Worship" from="#0f2027" to="#2c5364" />
          </div>
        }
        title="Available Everywhere"
        body={
          <p>
            Life.Church Worship’s latest album is here. These songs are an
            invitation to stay connected to God throughout the week, grow closer
            to Jesus, and worship Him with your whole heart.
          </p>
        }
      />
      <div className="w-full bg-white pb-14 -mt-4">
        <Platforms />
      </div>

      <IconBand
        bg="gray"
        icon={<ShirtIcon className="w-16 h-16" />}
        title="Wear reminders of God’s goodness and faithfulness wherever you go."
        ctas={[{ label: "Shop Merch", href: "https://shop.life.church" }]}
      />

      <IconBand
        bg="white"
        icon={<MusicIcon className="w-16 h-16" />}
        title="About Life.Church Worship"
        body={
          <p>
            Life.Church Worship is a ministry of Life.Church, an extension of
            the church’s mission to lead people to become fully devoted
            followers of Christ. This group of pastors is passionate about
            creating music that leads listeners to pursue a deeper relationship
            with Jesus.
          </p>
        }
      />

      <SignupBand
        title="Go beyond the music"
        body="Get updates about new releases, events, and much more. Subscribe with your email."
      />
    </>
  );
}

/** /worship/albums */
export function AlbumsPage() {
  return (
    <>
      <section className="w-full bg-[#191a18] text-white py-12 sm:py-20">
        <div className="lc-container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
          <div className="w-full max-w-[420px] mx-auto">
            <Cover title="Simple" subtitle="Life.Church Switch" from="#7f1d1d" to="#f97316" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-[14px] font-semibold uppercase tracking-[0.08em] opacity-80 mb-2">
              Latest Release
            </p>
            <h1 className="text-[40px] sm:text-[64px] font-black leading-[1.05] mb-2">
              Simple
            </h1>
            <p className="text-[18px] opacity-80 mb-7">2026</p>
            <div className="flex md:block justify-center">
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="lc-btn-primary-dark inline-flex items-center justify-center gap-2 text-[16px] min-h-[44px] px-8 py-[10px] w-full sm:w-auto"
              >
                Listen Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-12 sm:py-16">
        <div className="lc-container">
          <h2 className="sr-only">All albums</h2>
          <AlbumsGrid />
        </div>
      </section>
    </>
  );
}
