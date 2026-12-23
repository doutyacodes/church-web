export type VideoCategory =
  | "All"
  | "Holy Qurbana"
  | "Prayers & Chants"
  | "Teachings"
  | "Events & Choir"
  | "Archival";

export interface JacobiteVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  category: Exclude<VideoCategory, "All">;
  channel: "Malankara Vision" | "JSC News";
  thumbnail: string;
  watchUrl: string;
}

export type GalleryCategory =
  | "All"
  | "Holy Liturgy"
  | "Apostolic See & Synod"
  | "Faithful & Heritage";

export interface EcclesiasticalPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
}

export interface SacredMediaPortal {
  id: string;
  title: string;
  kind: string;
  description: string;
  href: string;
  external: boolean;
  actionLabel: string;
  image: string;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  "All",
  "Holy Qurbana",
  "Prayers & Chants",
  "Teachings",
  "Events & Choir",
  "Archival",
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Holy Liturgy",
  "Apostolic See & Synod",
  "Faithful & Heritage",
];

export const JACOBITE_VIDEOS: JacobiteVideoItem[] = [
  {
    id: "qurbana-jubilee-cathedral",
    youtubeId: "Z_hSiT7fTVU",
    title: "Holy Tri-Mass led by His Beatitude Catholicos Mor Baselios Joseph",
    subtitle:
      "Latest Jubilee Perunnal Moonninmel Qurbana celebrated with metropolitans, clergy, and the faithful.",
    category: "Holy Qurbana",
    channel: "JSC News",
    thumbnail: "/images/jacobite/media/Z_hSiT7fTVU.jpg",
    watchUrl: "https://www.youtube.com/watch?v=Z_hSiT7fTVU",
  },
  {
    id: "sandhya-prarthana-manjinikara",
    youtubeId: "Hnj3e_XHryk",
    title: "Evening Prayer (Sandhya Prarthana) in Syriac & Malayalam",
    subtitle:
      "Canonical Ramsho evening prayers chanted in traditional West Syriac and Malayalam at Manjinikara Dayro.",
    category: "Prayers & Chants",
    channel: "Malankara Vision",
    thumbnail: "/images/jacobite/media/Hnj3e_XHryk.jpg",
    watchUrl: "https://www.youtube.com/watch?v=Hnj3e_XHryk",
  },
  {
    id: "shunoyo-tradition-faith",
    youtubeId: "4Nt9259ogGY",
    title: "Tradition & Faith: Assumption of the Holy Virgin Mary",
    subtitle:
      "Syriac Orthodox theological reflection on Shunoyo and the Church's veneration of St. Mary, Mother of God.",
    category: "Teachings",
    channel: "Malankara Vision",
    thumbnail: "/images/jacobite/media/4Nt9259ogGY.jpg",
    watchUrl: "https://www.youtube.com/watch?v=4Nt9259ogGY",
  },
  {
    id: "mor-baselios-thomas-i-memorial",
    youtubeId: "eR00KOhLnac",
    title: "Memorial Service of Catholicos Mor Baselios Thomas I",
    subtitle:
      "Historic final liturgical rites and farewell broadcast featured on Malankara Vision honoring Mor Baselios Thomas I.",
    category: "Archival",
    channel: "JSC News",
    thumbnail: "/images/jacobite/media/eR00KOhLnac.jpg",
    watchUrl: "https://www.youtube.com/watch?v=eR00KOhLnac",
  },
];

export const ECCLESIASTICAL_GALLERY: EcclesiasticalPhoto[] = [
  {
    id: "gal-8",
    src: "/images/jacobite/gallery-8.jpg",
    alt: "Faithful gathered inside the Syriac Orthodox Cathedral during Holy Liturgy",
    title: "Holy Liturgy in the Cathedral",
    caption: "Global Syriac Orthodox congregation gathered before the Altar of God.",
    category: "Holy Liturgy",
  },
  {
    id: "gal-3",
    src: "/images/jacobite/gallery-3.jpg",
    alt: "His Holiness Patriarch Ignatius Aphrem II addressing the bishops and faithful",
    title: "Patriarchal Address from the Bema",
    caption: "His Holiness Moran Mor Ignatius Aphrem II addressing bishops, clergy, and believers.",
    category: "Apostolic See & Synod",
  },
  {
    id: "gal-2",
    src: "/images/jacobite/gallery-2.jpg",
    alt: "Gospel held over the head during Syriac Orthodox episcopal consecration",
    title: "Consecration & Laying on of Hands",
    caption: "Unbroken apostolic succession handed down through the solemn prayers of the Holy Synod.",
    category: "Holy Liturgy",
  },
  {
    id: "gal-1",
    src: "/images/jacobite/gallery-1.jpg",
    alt: "His Holiness the Patriarch blessing His Beatitude the Catholicos",
    title: "Apostolic Unity of Antioch & Malankara",
    caption: "His Holiness Patriarch Ignatius Aphrem II blessing His Beatitude Catholicos Mor Baselios Joseph.",
    category: "Apostolic See & Synod",
  },
  {
    id: "gal-synod",
    src: "/images/jacobite/synod-malankara.jpg",
    alt: "Metropolitans of the Holy Episcopal Synod gathered before the altar",
    title: "The Holy Episcopal Synod of Malankara",
    caption: "Shepherds of the Church assembled at the Patriarchal Centre.",
    category: "Apostolic See & Synod",
  },
  {
    id: "gal-4",
    src: "/images/jacobite/gallery-4.jpg",
    alt: "Bishops and priests vested in ceremonial white and gold during liturgy",
    title: "Clergy in Concelebration",
    caption: "Deacons and priests ministering around the Holy Sanctuary.",
    category: "Holy Liturgy",
  },
  {
    id: "gal-5",
    src: "/images/jacobite/gallery-5.jpg",
    alt: "Parishioners and faithful praying together inside the church nave",
    title: "The Living Body of Believers",
    caption: "Generations united together in prayer during cathedral worship.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-6",
    src: "/images/jacobite/gallery-6.jpg",
    alt: "Monastics, religious sisters, and congregation gathered for special service",
    title: "Religious Life & Service",
    caption: "Monastic sisters and parish members participating in diocesan fellowship.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-7",
    src: "/images/jacobite/gallery-7.jpg",
    alt: "Metropolitans gathered during synodal deliberation and prayer",
    title: "Episcopal Gathering",
    caption: "Metropolitans serving dioceses across Kerala, India, and the global diaspora.",
    category: "Apostolic See & Synod",
  },
  {
    id: "gal-9",
    src: "/images/jacobite/gallery-9.jpg",
    alt: "Clergy seated together in prayer during liturgical commemoration",
    title: "Prayers of the Church",
    caption: "Solemn assembly of presbyters and bishops in liturgical vesture.",
    category: "Holy Liturgy",
  },
  {
    id: "gal-11",
    src: "/images/jacobite/gallery-11.jpg",
    alt: "Faithful greeting the Patriarch and Catholicos during pastoral visitation",
    title: "Pastoral Reception",
    caption: "Parishioners welcoming church leadership with devotion and traditional honor.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-12",
    src: "/images/jacobite/gallery-12.jpg",
    alt: "Ceremonial procession welcomed warmly by youth and parishioners",
    title: "Procession Across Generations",
    caption: "Youth and parish families leading the welcoming procession during feast celebrations.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-pat1",
    src: "/images/jacobite/patriarchate-1.jpg",
    alt: "Patriarchal delegation visiting an ancient Syriac Orthodox stone cave sanctuary",
    title: "Ancient Stone Sanctuary",
    caption: "Early Christian cave heritage preserved under the Holy Apostolic See of Antioch.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-pat2",
    src: "/images/jacobite/patriarchate-2.jpg",
    alt: "Evening worship gathered inside a historic stone Syriac church courtyard",
    title: "Antiochian Stone Architecture",
    caption: "Faithful assembled inside an ancient courtyard sanctuary.",
    category: "Faithful & Heritage",
  },
  {
    id: "gal-pat3",
    src: "/images/jacobite/patriarchate-3.jpg",
    alt: "Solemn patriarchal procession inside a vaulted Syriac church",
    title: "Sanctuary Procession",
    caption: "West Syriac ceremonial procession with crosses and fans inside the cathedral.",
    category: "Holy Liturgy",
  },
];

export const SACRED_MEDIA_PORTALS: SacredMediaPortal[] = [
  {
    id: "malankara-vision-tv",
    title: "Malankara Vision Internet TV",
    kind: "Live Broadcast Network",
    description:
      "The official internet television portal of the Jacobite Syriac Orthodox Church featuring Perunnal telecasts and Church events.",
    href: "http://malankaravision.com/",
    external: true,
    actionLabel: "Visit Malankara Vision",
    image: "/images/jacobite/media/eR00KOhLnac.jpg",
  },
  {
    id: "malankara-vision-yt",
    title: "Malankara Vision YouTube (@MalankaraVision1)",
    kind: "Hymns, Sermons & Broadcasts",
    description:
      "Official channel preserving Sandhya Prarthana, devotional chants, teaching series, and Manjinikara pilgrimage coverage.",
    href: "https://www.youtube.com/@MalankaraVision1",
    external: true,
    actionLabel: "Open YouTube Channel",
    image: "/images/jacobite/media/Hnj3e_XHryk.jpg",
  },
  {
    id: "jsc-news-yt",
    title: "JSC News Official (@JSCNewsOfficial)",
    kind: "Live Liturgy & Synodal News",
    description:
      "Official video news desk covering Holy Tri-Mass broadcasts, Patriarchal & Catholicate visits, and diocesan celebrations.",
    href: "https://www.youtube.com/@JSCNewsOfficial",
    external: true,
    actionLabel: "Watch JSC News",
    image: "/images/jacobite/media/Z_hSiT7fTVU.jpg",
  },
  {
    id: "peshitta-bible-portal",
    title: "Official Peshitta Bible",
    kind: "Sacred Scripture",
    description:
      "Read and study the historic Syriac Peshitta text of Holy Scripture linked directly by the Jacobite Syriac Orthodox Church.",
    href: "https://www.peshittabible.org/",
    external: true,
    actionLabel: "Open Peshitta Bible",
    image: "/images/jacobite/gallery-2.jpg",
  },
  {
    id: "our-saints-portal",
    title: "Our Saints Archive",
    kind: "Hagiography & Spiritual Heritage",
    description:
      "Lives, prayers, and feast commemorations of Mar Gregorios of Parumala, Mor Baselios Yeldo, and fathers of the Syriac tradition.",
    href: "https://www.oursaints.org/",
    external: true,
    actionLabel: "Explore Our Saints",
    image: "/images/jacobite/saint-parumala.jpg",
  },
  {
    id: "facebook-live-channel",
    title: "Official Church Facebook Live",
    kind: "Live Events & Parish Updates",
    description:
      "Follow official announcements, live prayer streams, and pastoral messages shared across the global parish community.",
    href: "https://www.facebook.com/jacobitechurch",
    external: true,
    actionLabel: "Open Official Facebook",
    image: "/images/jacobite/gallery-11.jpg",
  },
  {
    id: "syriac-patriarchate",
    title: "Syriac Orthodox Patriarchate",
    kind: "Holy See of Antioch",
    description:
      "Universal encyclicals, news, and media resources published from Damascus and Atchaneh by the Holy Apostolic See.",
    href: "https://syriacpatriarchate.org/",
    external: true,
    actionLabel: "Visit Patriarchate",
    image: "/images/jacobite/patriarchate-3.jpg",
  },
  {
    id: "liturgical-worship-guide",
    title: "West Syriac Liturgy & Beth Gazo Hymns",
    kind: "Worship & Chants",
    description:
      "Explore the eight musical modes of Beth Gazo, the order of Holy Qurbana, and the canonical prayers of the day.",
    href: "/worship",
    external: false,
    actionLabel: "Read Worship Guide",
    image: "/images/jacobite/gallery-8.jpg",
  },
];
