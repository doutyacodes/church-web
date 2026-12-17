export type MediaLayoutKind = "full" | "split";
export type MediaCardShape = "landscape" | "square";

export interface MediaCardItem {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  overlayTint: string;
  badge?: string;
  accentStyle?: "display" | "editorial" | "podcast" | "youth" | "kids" | "album";
}

export interface MediaSectionData {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  layout: MediaLayoutKind;
  cardShape: MediaCardShape;
  theme: "light" | "dark";
  backgroundColor: string;
  pattern?: "loop-blobs" | "konnect-hex" | "crosstown-geo" | "early-waves";
  viewAllHref: string;
  headingTag: "h1" | "h2";
  items: MediaCardItem[];
}

export const MEDIA_SECTIONS: MediaSectionData[] = [
  {
    id: "message-series",
    title: "Message Series",
    layout: "full",
    cardShape: "landscape",
    theme: "light",
    backgroundColor: "#ffffff",
    viewAllHref: "#media-messages",
    headingTag: "h2",
    items: [
      {
        id: "come-to-worship",
        title: "COME TO WORSHIP",
        subtitle: "Christmas Series",
        image: "/images/media/series-light.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(138,14,24,0.72), rgba(45,6,12,0.84))",
        accentStyle: "display",
      },
      {
        id: "because-of-you",
        title: "BECAUSE OF YOU",
        subtitle: "Generosity & Impact",
        image: "/images/media/series-ocean.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,82,136,0.68), rgba(4,34,62,0.82))",
        accentStyle: "display",
      },
      {
        id: "supernatural",
        title: "SUPERNATURAL",
        subtitle: "6-Part Series",
        image: "/images/media/series-cosmic.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(72,22,120,0.68), rgba(20,8,44,0.82))",
        accentStyle: "display",
      },
      {
        id: "words-to-live-by",
        title: "WORDS TO LIVE BY",
        subtitle: "Wisdom From Proverbs",
        image: "/images/media/series-sunrise.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(140,76,18,0.65), rgba(32,18,8,0.82))",
        accentStyle: "display",
      },
      {
        id: "hope-in-the-dark",
        title: "HOPE IN THE DARK",
        subtitle: "Finding Peace",
        image: "/images/media/series-light.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(24,24,28,0.72), rgba(10,10,12,0.85))",
        accentStyle: "display",
      },
    ],
  },
  {
    id: "worship",
    title: "Worship",
    layout: "full",
    cardShape: "square",
    theme: "dark",
    backgroundColor: "#000000",
    viewAllHref: "#worship-albums",
    headingTag: "h2",
    items: [
      {
        id: "album-glory-in-the-room",
        title: "GLORY IN THE ROOM",
        subtitle: "Live EP",
        badge: "LCW",
        image: "/images/media/worship-stage.jpg",
        overlayTint: "rgba(0,0,0,0.42)",
        accentStyle: "album",
      },
      {
        id: "album-acoustic-sessions",
        title: "ACOUSTIC SESSIONS",
        subtitle: "Vol. 4",
        badge: "LCW",
        image: "/images/media/worship-guitar.jpg",
        overlayTint: "rgba(22,14,10,0.45)",
        accentStyle: "album",
      },
      {
        id: "album-everlasting",
        title: "EVERLASTING",
        subtitle: "Studio Album",
        badge: "LCW",
        image: "/images/media/worship-vinyl.jpg",
        overlayTint: "rgba(18,8,12,0.45)",
        accentStyle: "album",
      },
      {
        id: "album-all-for-you",
        title: "ALL FOR YOU",
        subtitle: "Live at Church",
        badge: "LCW",
        image: "/images/media/worship-hands.jpg",
        overlayTint: "rgba(8,22,42,0.48)",
        accentStyle: "album",
      },
      {
        id: "album-come-alive",
        title: "COME ALIVE",
        subtitle: "Single",
        badge: "LCW",
        image: "/images/media/series-cosmic.jpg",
        overlayTint: "rgba(28,12,56,0.45)",
        accentStyle: "album",
      },
      {
        id: "album-faithful-still",
        title: "FAITHFUL STILL",
        subtitle: "Live Sessions",
        badge: "LCW",
        image: "/images/media/series-sunrise.jpg",
        overlayTint: "rgba(38,20,10,0.45)",
        accentStyle: "album",
      },
      {
        id: "album-night-of-worship",
        title: "NIGHT OF WORSHIP",
        subtitle: "2026 Collection",
        badge: "LCW",
        image: "/images/media/worship-stage.jpg",
        overlayTint: "rgba(8,14,24,0.48)",
        accentStyle: "album",
      },
      {
        id: "album-hymns",
        title: "MODERN HYMNS",
        subtitle: "Acoustic",
        badge: "LCW",
        image: "/images/media/worship-guitar.jpg",
        overlayTint: "rgba(14,24,20,0.48)",
        accentStyle: "album",
      },
    ],
  },
  {
    id: "lifegroups",
    title: "LifeGroups",
    description:
      "We are meant to grow, laugh, and serve together. Find videos and discussion tools to help your LifeGroup connect with God and each other.",
    layout: "split",
    cardShape: "landscape",
    theme: "dark",
    backgroundColor: "#009a74",
    viewAllHref: "#media-lifegroups",
    headingTag: "h1",
    items: [
      {
        id: "lg-sisters",
        title: "Sisters 2026",
        subtitle: "6-Week Study",
        image: "/images/media/community-coffee.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,82,62,0.58), rgba(0,48,36,0.78))",
        accentStyle: "editorial",
      },
      {
        id: "lg-better-together",
        title: "Better Together",
        subtitle: "Community Series",
        image: "/images/media/community-sunset.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(16,66,52,0.55), rgba(8,36,28,0.78))",
        accentStyle: "editorial",
      },
      {
        id: "lg-foundations",
        title: "Foundations of Faith",
        subtitle: "Discussion Guide",
        image: "/images/media/community-family.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(12,72,58,0.58), rgba(6,34,28,0.78))",
        accentStyle: "editorial",
      },
      {
        id: "lg-marriage-study",
        title: "Stronger Together",
        subtitle: "Couples Study",
        image: "/images/media/community-coffee.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(22,62,50,0.58), rgba(8,28,22,0.8))",
        accentStyle: "editorial",
      },
    ],
  },
  {
    id: "lifechurch-now",
    title: "Life.Church Now",
    description:
      "You’re a part of something bigger. Here’s a glimpse of what God is doing through our church.",
    layout: "split",
    cardShape: "landscape",
    theme: "light",
    backgroundColor: "#f7f7f7",
    viewAllHref: "#media-stories",
    headingTag: "h2",
    items: [
      {
        id: "lcn-reaching-cities",
        title: "Reaching Our Cities",
        badge: "LC NOW",
        image: "/images/media/community-sunset.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
        accentStyle: "editorial",
      },
      {
        id: "lcn-family-hope",
        title: "Stories of Hope",
        badge: "LC NOW",
        image: "/images/media/community-family.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
        accentStyle: "editorial",
      },
      {
        id: "lcn-local-missions",
        title: "Serving Locally",
        badge: "LC NOW",
        image: "/images/media/community-coffee.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
        accentStyle: "editorial",
      },
      {
        id: "lcn-baptism-weekend",
        title: "New Beginnings",
        badge: "LC NOW",
        image: "/images/media/series-ocean.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
        accentStyle: "editorial",
      },
    ],
  },
  {
    id: "leadership-podcast",
    title: "Leadership Podcast",
    description:
      "Leadership. It’s in Your DNA. It’s the way God created you. You don’t have to know it all to be a great leader! In this podcast, you’ll get timely insights from Pastor Craig and his guests to make the most of your leadership potential.",
    layout: "split",
    cardShape: "landscape",
    theme: "light",
    backgroundColor: "#cbeaf7",
    viewAllHref: "#leadership-podcast",
    headingTag: "h2",
    items: [
      {
        id: "lp-habits",
        title: "HOW TO BUILD HIGH-TRUST TEAMS",
        badge: "CGLP",
        image: "/images/media/podcast-mic.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,136,196,0.78), rgba(0,68,112,0.88))",
        accentStyle: "podcast",
      },
      {
        id: "lp-clarity",
        title: "LEADING THROUGH UNCERTAINTY",
        badge: "CGLP",
        image: "/images/media/series-light.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,148,208,0.78), rgba(0,82,130,0.88))",
        accentStyle: "podcast",
      },
      {
        id: "lp-focus",
        title: "THE DISCIPLINE OF FOCUS",
        badge: "CGLP",
        image: "/images/media/podcast-mic.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(14,126,184,0.8), rgba(4,54,88,0.9))",
        accentStyle: "podcast",
      },
      {
        id: "lp-culture",
        title: "CREATING HEALTHY CULTURE",
        badge: "CGLP",
        image: "/images/media/community-coffee.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,158,204,0.78), rgba(0,76,118,0.88))",
        accentStyle: "podcast",
      },
    ],
  },
  {
    id: "switch",
    title: "Switch",
    subtitle: "6th - 12th Grade",
    description:
      "Switch addresses real issues that students face each day. Explore messages and clips designed for 6th-12th grade students as they discover who Jesus says they are, find a place to belong, and understand how to use their gifts to make a difference in the world.",
    layout: "split",
    cardShape: "landscape",
    theme: "dark",
    backgroundColor: "#0d0d0d",
    viewAllHref: "#media-switch",
    headingTag: "h2",
    items: [
      {
        id: "switch-identity",
        title: "WHO YOU ARE",
        subtitle: "Switch Series",
        image: "/images/media/youth-skate.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(16,16,20,0.68), rgba(148,28,38,0.72))",
        accentStyle: "youth",
      },
      {
        id: "switch-unstoppable",
        title: "UNSTOPPABLE",
        subtitle: "Student Night",
        image: "/images/media/worship-stage.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(12,12,16,0.72), rgba(48,28,118,0.72))",
        accentStyle: "youth",
      },
      {
        id: "switch-real-talk",
        title: "REAL TALK",
        subtitle: "Q&A Clips",
        image: "/images/media/community-sunset.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(14,14,14,0.72), rgba(18,92,102,0.72))",
        accentStyle: "youth",
      },
      {
        id: "switch-stand-out",
        title: "STAND OUT",
        subtitle: "Student Worship",
        image: "/images/media/youth-skate.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(20,14,24,0.72), rgba(124,42,16,0.72))",
        accentStyle: "youth",
      },
    ],
  },
  {
    id: "loop",
    title: "Loop",
    subtitle: "4th - 6th Grade",
    description:
      "Loop is designed to help kids discover who God is and find confidence in who they are in Him as they start to transition into middle school.",
    layout: "split",
    cardShape: "landscape",
    theme: "light",
    backgroundColor: "#ffffff",
    pattern: "loop-blobs",
    viewAllHref: "#media-loop",
    headingTag: "h2",
    items: [
      {
        id: "loop-level-up",
        title: "LEVEL UP!",
        badge: "LOOP",
        image: "/images/media/kids-laughing.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(255,132,0,0.48), rgba(20,90,220,0.62))",
        accentStyle: "kids",
      },
      {
        id: "loop-real-friends",
        title: "TRUE FRIENDS",
        badge: "LOOP",
        image: "/images/media/youth-skate.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(0,174,239,0.52), rgba(120,24,180,0.64))",
        accentStyle: "kids",
      },
      {
        id: "loop-big-questions",
        title: "BIG QUESTIONS",
        badge: "LOOP",
        image: "/images/media/kids-blocks.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(235,52,120,0.52), rgba(255,176,12,0.6))",
        accentStyle: "kids",
      },
      {
        id: "loop-game-on",
        title: "GAME ON!",
        badge: "LOOP",
        image: "/images/media/kids-crafts.jpg",
        overlayTint:
          "linear-gradient(135deg, rgba(24,168,84,0.52), rgba(0,132,208,0.64))",
        accentStyle: "kids",
      },
    ],
  },
  {
    id: "konnect",
    title: "Konnect",
    subtitle: "1st - 3rd Grade",
    description:
      "At Konnect, kids in 1st–3rd grade find a place they can have fun and belong with videos featuring the whole Konnect Crew, their favorite songs, and more right here.",
    layout: "split",
    cardShape: "landscape",
    theme: "dark",
    backgroundColor: "#082553",
    pattern: "konnect-hex",
    viewAllHref: "#media-konnect",
    headingTag: "h2",
    items: [
      {
        id: "konnect-crew",
        title: "Konnect Crew Adventures",
        badge: "Konnect",
        image: "/images/media/kids-laughing.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
        accentStyle: "kids",
      },
      {
        id: "konnect-fruit",
        title: "Choose Joy Every Day",
        badge: "Konnect",
        image: "/images/media/kids-crafts.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
        accentStyle: "kids",
      },
      {
        id: "konnect-songs",
        title: "Sing Along Favorites",
        badge: "Konnect",
        image: "/images/media/kids-blocks.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
        accentStyle: "kids",
      },
      {
        id: "konnect-kindness",
        title: "Power of Kindness",
        badge: "Konnect",
        image: "/images/media/kids-laughing.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
        accentStyle: "kids",
      },
    ],
  },
  {
    id: "crosstown",
    title: "Crosstown",
    subtitle: "5 Years - Kindergarten",
    description:
      "Five-year-olds and kindergartners love Crosstown’s fun music, video teaching, and activities focused on the Bible.",
    layout: "split",
    cardShape: "landscape",
    theme: "dark",
    backgroundColor: "#0caee8",
    pattern: "crosstown-geo",
    viewAllHref: "#media-crosstown",
    headingTag: "h2",
    items: [
      {
        id: "ct-god-made-me",
        title: "God Made Me Special",
        badge: "CROSSTOWN",
        image: "/images/media/kids-crafts.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
        accentStyle: "kids",
      },
      {
        id: "ct-jesus-loves",
        title: "Jesus Loves Everyone",
        badge: "CROSSTOWN",
        image: "/images/media/kids-laughing.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
        accentStyle: "kids",
      },
      {
        id: "ct-bible-heroes",
        title: "Bible Stories & Songs",
        badge: "CROSSTOWN",
        image: "/images/media/kids-blocks.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
        accentStyle: "kids",
      },
      {
        id: "ct-pray-anytime",
        title: "I Can Pray Anytime",
        badge: "CROSSTOWN",
        image: "/images/media/kids-crafts.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
        accentStyle: "kids",
      },
    ],
  },
  {
    id: "early-childhood",
    title: "Early Childhood",
    subtitle: "Birth - 4 Years",
    description:
      "Introduce your littlest ones to the wonder of God’s Word through age-specific lessons, fun animation, activities, and more.",
    layout: "split",
    cardShape: "landscape",
    theme: "light",
    backgroundColor: "#fdfcf2",
    pattern: "early-waves",
    viewAllHref: "#media-early-childhood",
    headingTag: "h2",
    items: [
      {
        id: "ec-creation",
        title: "God Made the World",
        subtitle: "Bible Lesson",
        image: "/images/media/kids-blocks.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(34,48,68,0.78), rgba(255,214,68,0.22))",
        accentStyle: "kids",
      },
      {
        id: "ec-david",
        title: "David & the Giant",
        subtitle: "Animated Story",
        image: "/images/media/kids-crafts.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(24,78,62,0.78), rgba(255,214,68,0.22))",
        accentStyle: "kids",
      },
      {
        id: "ec-noah",
        title: "Noah’s Big Boat",
        subtitle: "Sing-Along",
        image: "/images/media/kids-laughing.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(42,58,92,0.78), rgba(255,214,68,0.22))",
        accentStyle: "kids",
      },
      {
        id: "ec-christmas",
        title: "Happy Birthday Jesus",
        subtitle: "Holiday Story",
        image: "/images/hero-christmas.jpg",
        overlayTint:
          "linear-gradient(to top, rgba(84,22,28,0.78), rgba(255,214,68,0.2))",
        accentStyle: "kids",
      },
    ],
  },
];
