export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  description: string;
  isLive?: boolean;
  external?: boolean;
}

export interface StateLocationGroup {
  state: string;
  campuses: { id: string; name: string }[];
}

export interface NextStepCardItem {
  id: "prayer" | "lifegroup" | "new";
  title: string;
  description: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  {
    id: "attend-online",
    label: "Attend Online",
    href: "#online",
    description:
      "Check out a Life.Church message—live with our Church Online community.",
    isLive: true,
    external: true,
  },
  {
    id: "media",
    label: "Media",
    href: "/media",
    description: "Find Messages, LifeGroups & Kids Content, Worship and more.",
  },
  {
    id: "locations",
    label: "Locations",
    href: "/locations",
    description: "Find out more about our campuses located all over the US.",
  },
  {
    id: "give",
    label: "Give",
    href: "/giving",
    description:
      "Taking action on your generosity is simple. Find out how to give at Life.Church.",
  },
  {
    id: "who-we-are",
    label: "Who We Are",
    href: "/who-we-are",
    description:
      "Find out how we want to make a lasting difference in your life, our community, and the world.",
  },
  {
    id: "worship",
    label: "Worship",
    href: "/worship",
    description:
      "Discover original Life.Church Worship music and connect with our team.",
  },
  {
    id: "qoupled",
    label: "Coupled",
    href: "/coupled",
    description:
      "QOUPLED Christian Matrimony — connect with verified believers in faith and family.",
  },
];

export const WAYS_TO_CONNECT_ITEMS: NavLinkItem[] = [
  {
    id: "qoupled-matrimony",
    label: "Qoupled Matrimony",
    href: "/coupled",
    description:
      "Create your Christian matrimony profile, browse verified matches, and connect with faith-aligned families.",
  },
  {
    id: "kids",
    label: "Kids",
    href: "/kids",
    description:
      "Check out everything happening in LifeKids, our ministry for kids ages birth-6th grade.",
  },
  {
    id: "youth",
    label: "Youth",
    href: "/switch",
    description:
      "See how you can get involved in Switch, our student ministry for 6th-12th graders.",
  },
  {
    id: "lifegroups",
    label: "LifeGroups",
    href: "/lifegroups",
    description:
      "Find out how you can grow, laugh, and serve with other believers through a LifeGroup.",
  },
  {
    id: "missions",
    label: "Missions",
    href: "/missions",
    description:
      "Show God’s love in your city and around the world through Global and Local Mission Partners.",
  },
  {
    id: "you-said-yes",
    label: "You Said Yes",
    href: "/yes",
    description:
      "If you recently said yes to following Jesus, we have free resources just for you.",
  },
  {
    id: "start-serving",
    label: "Start Serving",
    href: "/serving",
    description:
      "God can use your gifts and skills to make a difference in the lives of others at Life.Church.",
  },
  {
    id: "grow-your-faith",
    label: "Grow Your Faith",
    href: "/tools",
    description:
      "Find tools, content, and guided journeys for going deeper in discipleship as you follow Jesus.",
  },
  {
    id: "careers",
    label: "Careers",
    href: "/careers",
    description:
      "Find out what it’s like to work at Life.Church and explore all of our open roles.",
  },
  {
    id: "shop",
    label: "Shop",
    href: "https://shop.life.church",
    description:
      "Share some good news with Life.Church apparel. Find your favorites at our online store.",
    external: true,
  },
];

export const ABOUT_US_ITEMS: NavLinkItem[] = [
  {
    id: "our-beliefs",
    label: "Our Beliefs",
    href: "/who-we-are/our-beliefs",
    description:
      "Learn more about what we believe as fully devoted followers of Christ.",
  },
  {
    id: "what-to-expect",
    label: "What to Expect",
    href: "/who-we-are/what-to-expect",
    description:
      "Visiting for the first time? We want you to know what you’ll find at Life.Church.",
  },
  {
    id: "for-churches",
    label: "For Churches",
    href: "/churches",
    description:
      "Find free tools and resources created by Life.Church for churches around the world.",
  },
  {
    id: "contact-us",
    label: "Contact Us",
    href: "/contact",
    description:
      "We love to hear from the great people who visit and attend Life.Church.",
  },
];

export const LOCATION_GROUPS: StateLocationGroup[] = [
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
      { id: "ok-broadway-britton", name: "Broadway and Britton" },
      { id: "ok-broken-arrow", name: "Broken Arrow" },
      { id: "ok-catoosa", name: "Catoosa" },
      { id: "ok-edmond", name: "Edmond" },
      { id: "ok-jenks", name: "Jenks" },
      { id: "ok-midtown-tulsa", name: "Midtown Tulsa" },
      { id: "ok-midwest-city", name: "Midwest City" },
      { id: "ok-moore", name: "Moore" },
      { id: "ok-mustang", name: "Mustang" },
      { id: "ok-norman", name: "Norman" },
      { id: "ok-nw-okc", name: "Northwest Oklahoma City" },
      { id: "ok-okc", name: "Oklahoma City" },
      { id: "ok-owasso", name: "Owasso" },
      { id: "ok-shawnee", name: "Shawnee" },
      { id: "ok-south-okc", name: "South Oklahoma City" },
      { id: "ok-south-tulsa", name: "South Tulsa" },
      { id: "ok-stillwater", name: "Stillwater" },
      { id: "ok-yukon", name: "Yukon" },
    ],
  },
  {
    state: "Tennessee",
    campuses: [
      { id: "tn-hendersonville", name: "Hendersonville" },
      { id: "tn-knoxville", name: "Knoxville" },
      { id: "tn-memphis", name: "Memphis" },
    ],
  },
  {
    state: "Texas",
    campuses: [
      { id: "tx-amarillo", name: "Amarillo" },
      { id: "tx-fort-worth", name: "Fort Worth" },
      { id: "tx-keller", name: "Keller" },
      { id: "tx-lubbock", name: "Lubbock" },
      { id: "tx-mid-cities", name: "Mid-Cities" },
    ],
  },
];

export const NEXT_STEP_CARDS: NextStepCardItem[] = [
  {
    id: "prayer",
    title: "Ask for Prayer",
    description: "We’d love to pray with you.",
    href: "/prayer",
  },
  {
    id: "lifegroup",
    title: "Join a LifeGroup",
    description: "Find the people you can grow, laugh, and pray with.",
    href: "/lifegroups",
  },
  {
    id: "new",
    title: "New to Life.Church?",
    description: "Tell us about yourself!",
    href: "/new",
  },
];

export const FOOTER_NAV_LINKS = [
  { label: "Watch", href: "/media" },
  { label: "Locations", href: "/locations" },
  { label: "Give", href: "/giving" },
  { label: "Coupled", href: "/coupled" },
  { label: "Tools", href: "/tools" },
  { label: "For Churches", href: "/churches" },
  { label: "Careers", href: "/careers" },
  { label: "Shop", href: "https://shop.life.church" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Vulnerability Disclosure Program", href: "/vulnerability-disclosure-program" },
  { label: "Cookie Preferences", href: "/cookies" },
];

export const RELATED_CONTENT_LINKS = [
  {
    label: "What Is Prayer? Plus the Best Example Prayers",
    href: "https://finds.life.church/prayers-for-strength/",
  },
  {
    label: "How to Study the Bible",
    href: "https://finds.life.church/beginners-guide-to-studying-the-bible/",
  },
  {
    label: "David and Goliath Bible Story Explained",
    href: "https://finds.life.church/david-and-goliath-bible-story-explained/",
  },
];
