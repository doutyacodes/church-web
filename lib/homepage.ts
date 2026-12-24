export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  description: string;
  isLive?: boolean;
  external?: boolean;
  disabled?: boolean;
}

export interface DioceseLocationGroup {
  state: string;
  campuses: { id: string; name: string }[];
}

export interface NextStepCardItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  {
    id: "media",
    label: "Media",
    href: "/media",
    description:
      "Ecclesiastical gallery, liturgical services, sacred traditions, and Malankara Vision resources.",
  },
  {
    id: "churches",
    label: "Churches",
    href: "/churches",
    description:
      "Explore parishes, church locations, and metropolitan dioceses across regions and the global diaspora.",
  },
  {
    id: "organization",
    label: "Organization",
    href: "/organization",
    description:
      "Canonical diocesan structure, patriarchal governance, the 1876 Mulamthuruthy Synod, and Church institutions.",
  },
  {
    id: "community",
    label: "Community",
    href: "/community",
    description:
      "Youth Association, MJSSA Sunday School, Martha Mariyam Vanitha Samajam, and the official Church Matrimony portal.",
  },
  {
    id: "interactive",
    label: "Interactive",
    href: "/interactive",
    description:
      "Church activities, pilgrimages, and Kids & Youth challenges with quizzes, location check-ins, step counters, and photo missions.",
  },
];

export const WAYS_TO_CONNECT_ITEMS: NavLinkItem[] = [
  {
    id: "youth-association",
    label: "Youth Association",
    href: "/community#youth",
    description:
      "The official youth wing of the Church fostering prayer, scripture study, leadership, and social commitment.",
  },
  {
    id: "mjssa",
    label: "MJSSA Sunday School",
    href: "/community#mjssa",
    description:
      "Malankara Jacobite Syrian Sunday School Association — nurturing children in Orthodox faith and Scripture.",
  },
  {
    id: "vanitha-samajam",
    label: "Vanitha Samajam",
    href: "/community#samajam",
    description:
      "Faith in Action through Love and Service — women's prayer fellowship, charity, and parish care.",
  },
  {
    id: "matrimony",
    label: "Church Matrimony",
    href: "/matrimony",
    description:
      "Official Christian matrimony portal connecting families and individuals within the Church community.",
  },
  {
    id: "dioceses",
    label: "Churches & Dioceses",
    href: "/churches",
    description:
      "Interactive parish directory and metropolitan districts spanning Kerala, India, and global regions.",
  },
];

export const ABOUT_US_ITEMS: NavLinkItem[] = [
  {
    id: "church-organization",
    label: "Organization",
    href: "/organization",
    description:
      "Canonical governance, diocesan structure, the 1876 Mulamthuruthy Synod, and hierarchy.",
  },
  {
    id: "media-broadcasts",
    label: "Media & Broadcasts",
    href: "/media",
    description:
      "Ecclesiastical gallery, liturgical services, and official Malankara Vision YouTube broadcasts.",
  },
  {
    id: "our-saints",
    label: "Our Saints",
    href: "https://www.oursaints.org/",
    description:
      "Explore the lives and feasts of St. Ephrem, St. Severus of Antioch, Parumala Thirumeni, and Holy Fathers.",
    external: true,
  },
  {
    id: "peshitta-bible",
    label: "Peshitta Bible",
    href: "https://www.peshittabible.org/",
    description:
      "Access the official Syriac Peshitta text of the Holy Scriptures revered by the Church.",
    external: true,
  },
  {
    id: "patriarchate",
    label: "Syriac Orthodox Patriarchate",
    href: "https://syriacpatriarchate.org/",
    description:
      "Official portal of the Holy Apostolic See of Antioch and All the East.",
    external: true,
  },
  {
    id: "contact-whatsapp",
    label: "Contact Us",
    href: "https://wa.me/918606815628",
    description:
      "Connect directly with the Jacobite Online Team on WhatsApp or via info@jacobiteonline.com.",
    external: true,
  },
];

export const LOCATION_GROUPS: DioceseLocationGroup[] = [
  {
    state: "Arkansas",
    campuses: [
      { id: "ar-fort-smith", name: "Fort Smith" },
      { id: "ar-rogers", name: "Rogers" },
    ],
  },
  {
    state: "Colorado",
    campuses: [
      { id: "co-colorado-springs", name: "Colorado Springs" },
      { id: "co-north-denver", name: "North Denver" },
      { id: "co-parker", name: "Parker" },
    ],
  },
  {
    state: "Florida",
    campuses: [
      { id: "fl-wellington", name: "Wellington" },
      { id: "fl-west-palm-beach", name: "West Palm Beach" },
    ],
  },
  {
    state: "Iowa",
    campuses: [{ id: "ia-des-moines", name: "Des Moines" }],
  },
  {
    state: "Kansas",
    campuses: [
      { id: "ks-derby", name: "Derby" },
      { id: "ks-east-wichita", name: "East Wichita" },
      { id: "ks-lenexa", name: "Lenexa" },
      { id: "ks-overland-park", name: "Overland Park" },
      { id: "ks-west-wichita", name: "West Wichita" },
    ],
  },
  {
    state: "Missouri",
    campuses: [
      { id: "mo-east-kansas-city", name: "East Kansas City" },
      { id: "mo-northland", name: "Northland" },
      { id: "mo-springfield", name: "Springfield" },
    ],
  },
  {
    state: "Nebraska",
    campuses: [
      { id: "ne-omaha", name: "Omaha" },
      { id: "ne-papillion", name: "Papillion" },
    ],
  },
  {
    state: "New Mexico",
    campuses: [{ id: "nm-rio-rancho", name: "Rio Rancho" }],
  },
  {
    state: "New York",
    campuses: [{ id: "ny-albany", name: "Albany" }],
  },
  {
    state: "Oklahoma",
    campuses: [
      { id: "ok-altus", name: "Altus" },
      { id: "ok-ardmore", name: "Ardmore" },
      { id: "ok-bixby", name: "Bixby" },
      { id: "ok-broken-arrow", name: "Broken Arrow" },
      { id: "ok-edmond", name: "Edmond" },
      { id: "ok-jenks", name: "Jenks" },
      { id: "ok-midwest-city", name: "Midwest City" },
      { id: "ok-moore", name: "Moore" },
      { id: "ok-mustang", name: "Mustang" },
      { id: "ok-norman", name: "Norman" },
      { id: "ok-okc", name: "Oklahoma City" },
      { id: "ok-owasso", name: "Owasso" },
      { id: "ok-shawnee", name: "Shawnee" },
      { id: "ok-south-okc", name: "South OKC" },
      { id: "ok-south-tulsa", name: "South Tulsa" },
      { id: "ok-stillwater", name: "Stillwater" },
      { id: "ok-tulsa", name: "Tulsa" },
      { id: "ok-yukon", name: "Yukon" },
    ],
  },
  {
    state: "Tennessee",
    campuses: [{ id: "tn-hendersonville", name: "Hendersonville" }],
  },
  {
    state: "Texas",
    campuses: [
      { id: "tx-fort-worth", name: "Fort Worth" },
      { id: "tx-haslet", name: "Haslet" },
      { id: "tx-keller", name: "Keller" },
      { id: "tx-lubbock", name: "Lubbock" },
      { id: "tx-midland", name: "Midland" },
      { id: "tx-shawnee-trail", name: "Shawnee Trail" },
    ],
  },
];

export const NEXT_STEP_CARDS: NextStepCardItem[] = [
  {
    id: "prayer",
    title: "Ask for Prayer",
    description: "Send a prayer request or reach our pastoral team.",
    href: "/prayer",
  },
  {
    id: "dioceses",
    title: "Explore Churches",
    description: "Connect with our parishes across India and the world.",
    href: "/churches",
  },
  {
    id: "youth",
    title: "Youth Association",
    description: "Faith formation, camps, and fellowship for young adults.",
    href: "/switch",
  },
];

export const FOOTER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Media", href: "/media" },
  { label: "Churches", href: "/churches" },
  { label: "Organization", href: "/organization" },
  { label: "Community", href: "/community" },
];

export const FOOTER_OUR_CHURCH_LINKS = [
  { label: "Home", href: "/" },
  { label: "Organization", href: "/organization" },
  { label: "Churches", href: "/churches" },
  { label: "Our Saints", href: "https://www.oursaints.org/" },
];

export const FOOTER_FAITH_LIFE_LINKS = [
  { label: "Media", href: "/media" },
  { label: "Peshitta Bible", href: "https://www.peshittabible.org/" },
  { label: "Malankara Vision", href: "https://www.youtube.com/@MalankaraVision1" },
  { label: "Syriac Orthodox Patriarchate", href: "https://syriacpatriarchate.org/" },
];

export const FOOTER_GET_INVOLVED_LINKS = [
  { label: "Community", href: "/community" },
  { label: "Matrimony", href: "/matrimony" },
  { label: "Matrimony Sign In", href: "/matrimony/login" },
  { label: "Contact Us", href: "https://wa.me/918606815628" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

export const RELATED_CONTENT_LINKS = [
  { label: "Syriac Orthodox Patriarchate", href: "https://syriacpatriarchate.org/" },
  { label: "Malankara Vision", href: "http://malankaravision.com/" },
  { label: "Our Saints", href: "https://www.oursaints.org/" },
  { label: "Peshitta Bible", href: "https://www.peshittabible.org/" },
];
