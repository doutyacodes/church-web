export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  description: string;
  isLive?: boolean;
  external?: boolean;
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
    id: "our-church",
    label: "Our Church",
    href: "/who-we-are",
    description:
      "Apostolic heritage from St. Peter at Antioch (AD 37) and St. Thomas in India (AD 52), dioceses, and leadership.",
  },
  {
    id: "faith-worship",
    label: "Faith & Worship",
    href: "/worship",
    description:
      "West Syriac Liturgy of St. James, the Nicene Creed, Peshitta Bible, and liturgical calendar.",
  },
  {
    id: "media",
    label: "Media",
    href: "/media",
    description:
      "Ecclesiastical gallery, liturgical services, sacred traditions, and Malankara Vision resources.",
  },
  {
    id: "community",
    label: "Community",
    href: "/matrimony",
    description:
      "Verified Church community connections including Qoupleed Matrimony, Youth Association, MJSSA, and fellowships.",
  },
  {
    id: "find-a-church",
    label: "Find a Church",
    href: "/locations",
    description:
      "Explore Malankara dioceses across Kerala, India, the Middle East, Europe, the Americas, and Australia.",
  },
  {
    id: "give",
    label: "Give",
    href: "/giving",
    description:
      "Support Church charitable missions, educational initiatives, and parish ministry.",
  },
];

export const WAYS_TO_CONNECT_ITEMS: NavLinkItem[] = [
  {
    id: "youth-association",
    label: "Youth Association",
    href: "/switch",
    description:
      "The official youth wing of the Church fostering prayer, scripture study, leadership, and social commitment.",
  },
  {
    id: "mjssa",
    label: "MJSSA Sunday School",
    href: "/kids",
    description:
      "Malankara Jacobite Syrian Sunday School Association — nurturing children in Orthodox faith and Scripture.",
  },
  {
    id: "vanitha-samajam",
    label: "Vanitha Samajam",
    href: "/serving",
    description:
      "Faith in Action through Love and Service — women's prayer fellowship, charity, and parish care.",
  },
  {
    id: "qoupleed",
    label: "Qoupleed Matrimony",
    href: "/matrimony",
    description:
      "Verified Christian matrimony portal connecting families within the Church community.",
  },
  {
    id: "dioceses",
    label: "Dioceses Directory",
    href: "/locations",
    description:
      "Metropolitan districts spanning Kerala, Rest of India, and the global diaspora under the Holy Synod.",
  },
];

export const ABOUT_US_ITEMS: NavLinkItem[] = [
  {
    id: "church-history",
    label: "Church History",
    href: "/who-we-are",
    description:
      "From the See of Antioch and the 1876 Mulamthuruthy Synod to the living Malankara Church today.",
  },
  {
    id: "our-faith",
    label: "Syriac Orthodox Faith",
    href: "/worship",
    description:
      "Theosis, Miaphysite Christology, Peshitta Holy Bible, and the first three Ecumenical Councils.",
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
    id: "seminary",
    label: "MSOTS Udayagiri",
    href: "/churches",
    description:
      "Malankara Syrian Orthodox Theological Seminary training clergy in theology, liturgy, and canon law.",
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
    title: "Explore Dioceses",
    description: "Connect with our parishes across India and the world.",
    href: "/locations",
  },
  {
    id: "youth",
    title: "Youth Association",
    description: "Faith formation, camps, and fellowship for young adults.",
    href: "/switch",
  },
];

export const FOOTER_NAV_LINKS = [
  { label: "Our Church", href: "/who-we-are" },
  { label: "Faith & Worship", href: "/worship" },
  { label: "Dioceses", href: "/locations" },
  { label: "Media", href: "/media" },
  { label: "Community", href: "/matrimony" },
  { label: "Give", href: "/giving" },
];

export const FOOTER_OUR_CHURCH_LINKS = [
  { label: "History", href: "/who-we-are" },
  { label: "Leadership", href: "/who-we-are#leadership" },
  { label: "Dioceses", href: "/locations" },
  { label: "Saints", href: "https://www.oursaints.org/" },
  { label: "Organizations", href: "/serving" },
];

export const FOOTER_FAITH_LIFE_LINKS = [
  { label: "Holy Qurbana", href: "/worship" },
  { label: "Peshitta Bible", href: "https://www.peshittabible.org/" },
  { label: "Liturgical Calendar", href: "/#daily-faith" },
  { label: "Media", href: "/media" },
  { label: "Sunday School (MJSSA)", href: "/kids" },
];

export const FOOTER_GET_INVOLVED_LINKS = [
  { label: "Community & Matrimony", href: "/matrimony" },
  { label: "Find a Church", href: "/locations" },
  { label: "Youth Association", href: "/switch" },
  { label: "Give", href: "/giving" },
  { label: "Contact Us", href: "https://wa.me/918606815628" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/vulnerability-disclosure-program" },
];

export const RELATED_CONTENT_LINKS = [
  { label: "Syriac Orthodox Patriarchate", href: "https://syriacpatriarchate.org/" },
  { label: "Malankara Vision", href: "http://malankaravision.com/" },
  { label: "Our Saints", href: "https://www.oursaints.org/" },
  { label: "Peshitta Bible", href: "https://www.peshittabible.org/" },
];
