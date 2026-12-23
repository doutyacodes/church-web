import feastCalendarRaw from "@/lib/feast-calendar.json";

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface FeastEntry {
  dateKey: string;
  formattedDate: string;
  feastName: string;
  isToday: boolean;
}

export interface HistoricalMilestone {
  id: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface DioceseRegionTab {
  id: "kerala" | "india" | "global";
  label: string;
  subtitle: string;
  items: Array<{ diocese: string; bishop: string }>;
}

export interface CommunityPillar {
  id: string;
  tabLabel: string;
  headline: string;
  quoteOrMotto: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_CAROUSEL_SLIDES: HeroSlide[] = [
  {
    id: "cathedral-liturgy",
    src: "/images/jacobite/gallery-8.jpg",
    alt: "Faithful gathered inside the Syriac Orthodox Cathedral during Holy liturgy",
    caption: "Holy Liturgy & Global Congregation",
  },
  {
    id: "apostolic-blessing",
    src: "/images/jacobite/gallery-3.jpg",
    alt: "His Holiness Patriarch Ignatius Aphrem II addressing the bishops and faithful",
    caption: "United Under the Holy See of Antioch",
  },
  {
    id: "ancient-monastery",
    src: "/images/jacobite/patriarchate-1.jpg",
    alt: "Patriarchal delegation visiting an ancient Syriac Orthodox stone cave sanctuary",
    caption: "Preserved Across Nearly Two Millennia",
  },
  {
    id: "synod-malankara",
    src: "/images/jacobite/synod-malankara.jpg",
    alt: "Bishops of the Holy Episcopal Synod gathered before the sanctuary altar",
    caption: "The Holy Episcopal Synod of Malankara",
  },
  {
    id: "faithful-welcome",
    src: "/images/jacobite/gallery-12.jpg",
    alt: "Patriarchal and Catholicate procession welcomed warmly by members and youth",
    caption: "Living Tradition Across Generations",
  },
];

export const FAITH_ACTION_LINKS = [
  {
    label: "Explore Syriac Orthodox Faith & Creed",
    href: "/worship",
    external: false,
  },
  {
    label: "Watch Live on Malankara Vision",
    href: "https://www.youtube.com/@MalankaraVision1",
    external: true,
  },
  {
    label: "Read the Official Peshitta Bible",
    href: "https://www.peshittabible.org/",
    external: true,
  },
  {
    label: "Browse Feasts & Liturgical Calendar",
    href: "#daily-faith",
    external: false,
  },
];

export const DAILY_COMPANION_ITEMS = [
  {
    id: "scripture",
    title: "Peshitta Holy Bible",
    subtitle: "The official Syriac text revered by the Church",
    href: "https://www.peshittabible.org/",
    external: true,
  },
  {
    id: "faith-creed",
    title: "Nicene Faith & Liturgy",
    subtitle: "Miaphysite Christology & West Syriac Rite of St. James",
    href: "/worship",
    external: false,
  },
  {
    id: "calendar",
    title: "Full Liturgical Year Calendar",
    subtitle: "Explore all feasts, fasts & saints commemorated in 2026",
    href: "#open-calendar",
    external: false,
  },
  {
    id: "saints",
    title: "Witness of Our Saints",
    subtitle: "St. Ephrem, St. Severus & Parumala Thirumeni",
    href: "https://www.oursaints.org/",
    external: true,
  },
];

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    id: "ad37",
    year: "AD 37",
    title: "The Apostolic See of Antioch",
    summary:
      "Established by St. Peter the Apostle in Antioch—where the disciples were first called Christians (Acts 11:26). The Syriac Orthodox Church continues this unbroken apostolic lineage.",
    image: "/images/jacobite/patriarchate-1.jpg",
    imageAlt: "Ancient Syriac Orthodox cave sanctuary and patriarchal delegation",
  },
  {
    id: "ad52",
    year: "AD 52",
    title: "St. Thomas Arrives in Malankara",
    summary:
      "The Apostle Thomas landed on the shores of Kerala and founded the seven ancient churches of Malankara, planting the Gospel deeply into Indian soil.",
    image: "/images/jacobite/patriarchate-2.jpg",
    imageAlt: "Hierarchs of the Apostolic tradition standing in fellowship",
  },
  {
    id: "1653",
    year: "1653",
    title: "The Oath of Coonan Cross",
    summary:
      "Standing firmly for their Eastern Orthodox autonomy and Antiochian heritage, the Malankara faithful reaffirmed communion with the Syriac Orthodox Patriarchate.",
    image: "/images/jacobite/gallery-2.jpg",
    imageAlt: "Bishops raising the Holy Gospel during liturgical service",
  },
  {
    id: "1876",
    year: "1875–1877",
    title: "Patriarch Ignatius Peter IV & Mulamthuruthy Synod",
    summary:
      "During his historic visit, His Holiness Patriarch Ignatius Peter IV convened the Mulamthuruthy Synod (June 1876), organized Malankara into seven dioceses, and established participatory church governance.",
    image: "/images/jacobite/synod-malankara.jpg",
    imageAlt: "Holy Episcopal Synod of Malankara gathered before the altar",
  },
];

export const DIOCESE_REGION_TABS: DioceseRegionTab[] = [
  {
    id: "kerala",
    label: "Dioceses in Kerala",
    subtitle: "Heartland dioceses serving parishes across Kerala under appointed Metropolitans.",
    items: [
      { diocese: "Kollam Diocese", bishop: "H.G. Mor Thevodosios Mathews" },
      { diocese: "Niranam Diocese", bishop: "H.G. Mor Coorilos Geevarghese" },
      { diocese: "Thumpamon Diocese", bishop: "H.G. Mor Militheos Yuhanon" },
      { diocese: "Kottayam Diocese", bishop: "H.G. Mor Thimotheos Thomas" },
      { diocese: "Idukki Diocese", bishop: "H.G. Mor Philoxenos Zacharias" },
      { diocese: "Kandanad Diocese", bishop: "H.G. Mor Julius Elias" },
    ],
  },
  {
    id: "india",
    label: "Outside Kerala (India)",
    subtitle: "Metropolitan districts serving Malankara faithful across major Indian cities.",
    items: [
      { diocese: "Bengaluru Diocese", bishop: "Serving Karnataka & neighboring parishes" },
      { diocese: "Chennai Diocese", bishop: "Serving Tamil Nadu & Puducherry parishes" },
      { diocese: "Mumbai Diocese", bishop: "Serving Maharashtra & western India" },
      { diocese: "Delhi Diocese", bishop: "Serving northern India congregations" },
      { diocese: "Mylapore Diocese", bishop: "Serving southern coastal & eastern parishes" },
      { diocese: "Honnavar Mission", bishop: "Pastoral & charitable mission region" },
    ],
  },
  {
    id: "global",
    label: "Outside India (Diaspora)",
    subtitle: "Connecting Syriac Orthodox families and youth across five continents.",
    items: [
      { diocese: "Malankara Archdiocese of North America", bishop: "USA & Canada parishes" },
      { diocese: "United Kingdom & Europe", bishop: "UK, Germany, Switzerland & Ireland" },
      { diocese: "United Arab Emirates & Gulf", bishop: "UAE, Oman, Bahrain, Kuwait & Qatar" },
      { diocese: "Australia & New Zealand", bishop: "Oceania parishes & youth fellowships" },
    ],
  },
];

export const DISCOVER_LEAD_CARD = {
  id: "gallery",
  title: "Ecclesiastical Gallery & Malankara Vision",
  description:
    "Explore authentic liturgical celebrations, Episcopal consecrations, sacred chants, and visual stories from across Malankara and the Patriarchate.",
  image: "/images/jacobite/gallery-12.jpg",
  href: "/media",
};

export const DISCOVER_SIDE_ITEMS = [
  {
    id: "saints",
    category: "Heritage",
    title: "St. Gregorios of Parumala & Fathers",
    description: "Read biographies and feast traditions of Syriac Orthodox saints.",
    image: "/images/jacobite/saint-parumala.jpg",
    href: "https://www.oursaints.org/",
    external: true,
  },
  {
    id: "faith",
    category: "Doctrine",
    title: "Understand Our Faith",
    description: "The Nicene Creed, Peshitta Bible, and three Ecumenical Councils.",
    image: "/images/jacobite/patriarchate-2.jpg",
    href: "/worship",
    external: false,
  },
  {
    id: "youth-mjssa",
    category: "Next Generation",
    title: "For Young Minds (MJSSA & Youth)",
    description: "Catechism curriculum, camps, and Christian formation for youth.",
    image: "/images/jacobite/gallery-11.jpg",
    href: "/switch",
    external: false,
  },
];

export const COMMUNITY_PILLARS: CommunityPillar[] = [
  {
    id: "youth",
    tabLabel: "Youth Association",
    headline: "A Bridge Between Ancient Tradition and Modern Youth.",
    quoteOrMotto:
      "“Let no one despise your youth, but be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity.” — 1 Timothy 4:12",
    description:
      "Organised across Parish, Diocesan, and Central levels at Puthencruz, the Youth Association empowers young men and women to live their Syriac Orthodox faith actively.",
    highlights: [
      "Bible studies, retreats, leadership camps & workshops on current issues",
      "Digital media outreach, cultural gatherings & pilgrimages",
      "Social commitment & charitable outreach serving local communities",
    ],
    image: "/images/jacobite/gallery-11.jpg",
    imageAlt: "Youth and parish faithful greeting Church leadership",
    ctaLabel: "Explore Youth Association",
    ctaHref: "/switch",
  },
  {
    id: "matrimony",
    tabLabel: "Qoupleed Matrimony",
    headline: "Verified Christian Matrimony Built on Shared Faith.",
    quoteOrMotto:
      "Built for Jacobite and Christian families seeking purpose-driven, moderated connections.",
    description:
      "Integrated directly into the Church community, Qoupleed lets members create verified matrimony profiles, filter by denomination and parish, and connect safely.",
    highlights: [
      "Church moderator profile verification before public listing",
      "Contact phone & email stay private until accepted mutual sharing",
      "Filter by age, parish, denomination, location & education",
    ],
    image: "/images/jacobite/gallery-6.jpg",
    imageAlt: "Parish families, sisters, and community gathered together",
    ctaLabel: "Open Qoupleed Matrimony",
    ctaHref: "/matrimony",
  },
  {
    id: "mjssa",
    tabLabel: "MJSSA Sunday School",
    headline: "Nurturing Young Minds in Scripture & Tradition.",
    quoteOrMotto:
      "“Train up a child in the way he should go; and when he is old, he will not depart from it.” — Proverbs 22:6",
    description:
      "The Malankara Jacobite Syrian Sunday School Association (MJSSA) imparts biblical knowledge and West Syriac liturgical heritage across every parish in India and abroad.",
    highlights: [
      "Guided by the Sunday School Board appointed by the Holy Episcopal Synod",
      "Structured curriculum preserving Orthodox prayers & hymns",
      "Over a century of catechetical formation for children and youth",
    ],
    image: "/images/jacobite/gallery-5.jpg",
    imageAlt: "Multi-generational parish congregation inside the sanctuary",
    ctaLabel: "Explore MJSSA",
    ctaHref: "/kids",
  },
  {
    id: "vocations",
    tabLabel: "Vanitha Samajam & Service",
    headline: "Faith in Action Through Love and Service.",
    quoteOrMotto:
      "Serving parishes, schools, orphanages, and families across every diocese.",
    description:
      "Alongside Vanitha Samajam’s weekly prayer meetings and charitable welfare programs, discover opportunities to volunteer, serve, or build a career within Church institutions.",
    highlights: [
      "Visiting the sick, elderly, and supporting charitable welfare",
      "Support to catechism, parish feasts & devotional publications",
      "Explore service roles across schools, clinics & administration",
    ],
    image: "/images/jacobite/patriarchate-3.jpg",
    imageAlt: "Clergy and leaders gathered in pastoral dialogue",
    ctaLabel: "Discover Ministries & Roles",
    ctaHref: "/serving",
  },
];

export const LEADERSHIP_HEADS = [
  {
    id: "patriarch",
    name: "His Holiness Moran Mor Ignatius Aphrem II",
    role: "Patriarch of Antioch & All the East",
    subtitle: "Supreme Head of the Universal Syriac Orthodox Church",
    image: "/images/jacobite/patriarch-aphrem-ii.png",
  },
  {
    id: "catholicos",
    name: "His Beatitude Aboon Mor Baselios Joseph",
    role: "Catholicos of India (Maphrian)",
    subtitle:
      "Head of the Church in India presiding over the Holy Episcopal Synod in Malankara",
    image: "/images/jacobite/catholicos-baselios-joseph.png",
  },
];

export function getFeastCalendarData(): Record<string, { feastName: string }> {
  return feastCalendarRaw as Record<string, { feastName: string }>;
}

export function getDailyAndUpcomingFeasts(referenceDate = new Date()): {
  todayEntry: FeastEntry | null;
  upcoming: FeastEntry[];
  monthName: string;
  monthEvents: FeastEntry[];
} {
  const calendar = getFeastCalendarData();
  const y = referenceDate.getFullYear();
  const m = referenceDate.getMonth() + 1;
  const d = referenceDate.getDate();
  const todayKey = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const formatKey = (key: string) => {
    const [yy, mm, dd] = key.split("-").map(Number);
    return `${months[(mm || 1) - 1]} ${dd}, ${yy}`;
  };

  const sortedKeys = Object.keys(calendar).sort();
  const todayRaw = calendar[todayKey];
  const todayEntry: FeastEntry | null = todayRaw
    ? {
        dateKey: todayKey,
        formattedDate: formatKey(todayKey),
        feastName: todayRaw.feastName,
        isToday: true,
      }
    : null;

  const upcoming: FeastEntry[] = sortedKeys
    .filter((k) => k >= todayKey)
    .slice(0, 4)
    .map((k) => ({
      dateKey: k,
      formattedDate: formatKey(k),
      feastName: calendar[k].feastName,
      isToday: k === todayKey,
    }));

  const fallbackUpcoming =
    upcoming.length > 0
      ? upcoming
      : sortedKeys.slice(-4).map((k) => ({
          dateKey: k,
          formattedDate: formatKey(k),
          feastName: calendar[k].feastName,
          isToday: false,
        }));

  const monthPrefix = `${y}-${String(m).padStart(2, "0")}-`;
  const monthEvents: FeastEntry[] = sortedKeys
    .filter((k) => k.startsWith(monthPrefix))
    .map((k) => ({
      dateKey: k,
      formattedDate: formatKey(k),
      feastName: calendar[k].feastName,
      isToday: k === todayKey,
    }));

  return {
    todayEntry,
    upcoming: fallbackUpcoming,
    monthName: `${months[referenceDate.getMonth()]} ${y}`,
    monthEvents,
  };
}
