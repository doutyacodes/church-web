export interface OrganizationSectionText {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface DioceseAppointmentRow {
  diocese: string;
  bishop: string;
}

export interface CatholicosHistoryRow {
  name: string;
  period: string;
}

export interface HierarchyTier {
  rank: string;
  title: string;
  description: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  shortLabel: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  highlights?: { title: string; detail: string }[];
  quote?: { text: string; citation: string };
}

export interface DiocesanRegionGroup {
  id: "kerala" | "special" | "india" | "global";
  label: string;
  heading: string;
  note?: string;
  rows: DioceseAppointmentRow[];
}

export const ORG_LEAD_INTRO = {
  title: "Malankara Jacobite Syrian Church",
  subtitle: "Under the Holy Apostolic See of Antioch and All the East.",
  summary:
    "The Syriac Orthodox Church of India, formally known as the Jacobite Syriac Orthodox Church (Jacobite Syrian Christian Church), stands as the authentic continuation of the apostolic faith planted in India by St. Thomas the Apostle in 52 AD. As an integral and inseparable part of the Syriac Orthodox Church of Antioch, it acknowledges the Patriarch of Antioch and All the East as its supreme spiritual head, preserving the ancient bond between the See of St. Peter at Antioch and Malankara.",
};

export const MOTHER_CHURCH_SECTIONS = {
  motherChurch: {
    title: "The Syriac Orthodox Church of Antioch: Our Mother Church",
    paragraphs: [
      "The Syriac Orthodox Church of Antioch stands as one of the most ancient autocephalous Oriental Orthodox Churches in Christendom, tracing its unbroken episcopal succession from the Apostolic See established by St. Peter himself at Antioch in the first century. As the successor to that apostolic See, the Patriarch of Antioch and All the East holds the highest ecclesiastical authority within our Church, serving as the supreme guardian of the Orthodox faith, the protector of apostolic tradition, and the overseer of all dioceses and parishes dispersed throughout the world. Employing the Divine Liturgy of St. James the Apostle — the most ancient of all extant liturgical formularies — it preserves the Johannine theological tradition and West Syriac liturgical patrimony.",
      "The Patriarch of Antioch exercises supreme patriarchal jurisdiction across the ancient lands of the Middle East, the diaspora communities in Europe and North America, and the churches of India. Rooted in apostolic succession and sacramental theology, the Patriarch alone possesses the authority to consecrate the Holy Mooron (Sacred Chrism), to ordain metropolitans and bishops, to establish and reorganize dioceses, and to pronounce definitive judgments on matters of faith and discipline.",
    ],
  },
  malankaraChurch: {
    title: "The Malankara Jacobite Syrian Church",
    paragraphs: [
      "Established when St. Thomas the Apostle brought the Gospel to Kerala's shores in 52 AD, founding seven communities of believers and seven churches, the Malankara Church preserves the West Syriac liturgy and unbroken apostolic succession. The term 'Malankara' derives from the Malayalam words 'Mala' (hill) and 'Ankara' (region), denoting the Christian communities along the Kerala coast serving as a living bridge between the ancient Christian East and Asia.",
      "The relationship between the Malankara Church and the Syriac Orthodox Church of Antioch is not one of colonial dependence or administrative convenience, but a profound ecclesiological unity rooted in shared apostolic faith, common liturgical practice, identical doctrinal commitment, and Eucharistic fellowship. The Patriarch of Antioch stands as the visible guarantor of apostolic continuity, doctrinal integrity, and sacramental validity.",
    ],
  },
  apexLeadership: [
    {
      role: "Supreme Head of the Universal Syriac Orthodox Church",
      name: "His Holiness Moran Mor Ignatius Aphrem II",
      title: "Patriarch of Antioch and All the East",
      detail:
        "Stands at the apex of the Church's hierarchy, preserving apostolic unity, canonical order, and consecration of the Holy Mooron worldwide.",
      image: "/images/jacobite/patriarch-aphrem-ii.png",
    },
    {
      role: "Head of the Church in India (Second in Ecclesiastical Rank)",
      name: "His Beatitude Aboon Mor Baselios Joseph",
      title: "Catholicos of India (Maphrian)",
      detail:
        "Elevated on 25 March 2025 at St. Mary's Patriarchal Cathedral, Atchaneh, Lebanon by the Patriarch himself; presides over the Holy Episcopal Synod of the Church in India.",
      image: "/images/jacobite/catholicos-baselios-joseph.png",
    },
  ],
};

export const CANONICAL_FOUNDATIONS: OrganizationSectionText[] = [
  {
    id: "territorial-episcopacy",
    heading: "The Principle of Territorial Episcopacy in the Early Church",
    paragraphs: [
      "From the earliest centuries of Christianity, the Church has organized itself on a territorial basis. Each city or region had its own bishop exercising pastoral care within his defined territory — presupposed in Canon 8 of Nicaea (325 AD) and explicitly mandated by Canon 2 of Constantinople (381 AD), which forbids bishops from interfering in dioceses outside their competence.",
      "The Apostolic Canons revered in the Syriac Orthodox tradition likewise insist on defined boundaries: Canon 34 establishes that bishops of every nation acknowledge the first among them without exceeding their jurisdiction, while Canon 35 prohibits ordaining outside one's own territory.",
    ],
  },
  {
    id: "sacramental-icon",
    heading: "The Theological Rationale: Bishop as Sacramental Icon",
    paragraphs: [
      "Theologically, the bishop represents Christ to his flock and the flock to Christ — not merely an administrator, but the celebrant of the Holy Qurbono (Eucharist) and guardian of apostolic teaching. As St. Ignatius of Antioch wrote in his Epistle to the Smyrnaeans: \"Where the bishop is, there let the people be, just as where Jesus Christ is, there is the Church.\"",
      "Territorial clarity prevents jurisdictional conflicts, ensures full pastoral coverage, and maintains sacramental order across the Church's two-thousand-year history.",
    ],
  },
  {
    id: "patriarchal-prerogative",
    heading: "Exclusive Patriarchal Prerogative of Diocesan Formation",
    paragraphs: [
      "The creation, division, and reorganization of dioceses falls exclusively under the jurisdiction of the Patriarch of Antioch — not as a synodal function, but as a patriarchal prerogative rooted in the See of St. Peter, affirmed by Canon 6 of Nicaea and Canon 2 of Constantinople (381 AD).",
      "Thus, when His Holiness Patriarch Ignatius Peter IV divided Malankara into seven dioceses and consecrated six bishops during his apostolic visit of 1875–1877, it was the Patriarch's own sovereign canonical act of ecclesiastical governance rather than an act arising from or delegated to the Mulamthuruthy Synod.",
    ],
  },
  {
    id: "antiochene-jurisdiction",
    heading: "The Antiochene Patriarchal Jurisdiction Over the East",
    paragraphs: [
      "Founded upon apostolic succession from St. Peter and confirmed by the ecumenical councils, all bishops of the East must remain in communion with the Patriarch of Antioch. A bishop in the East outside communion with the Holy See of Antioch is considered canonically invalid.",
      "This foundational principle was solemnly reaffirmed during the Patriarch's 1875–1877 visitation and formally acknowledged by the faithful through the Mulamthuruthy Padiyola.",
    ],
  },
];

export const HISTORICAL_TIMELINE = [
  {
    period: "52 AD – 9th Century",
    title: "Apostolic Foundation & Syrian Fathers",
    body: [
      "According to ancient St. Thomas Christian tradition, the Apostle Thomas arrived at Maliankara (Cranganore) in 52 AD and established seven churches at Maliankara (Kodungalloor), Palayoor, Kottakkavu (North Paravur), Kokkamangalam, Chayal (Nilackel), Niranam, and Kollam.",
      "In the 9th century (circa 825 AD), Syrian fathers Mor Shabor and Mor Aphroth, together with the merchant Iyob and Syrian prelates, strengthened Malankara's living bond with the Antiochene Syriac Orthodox heritage.",
    ],
  },
  {
    period: "1653 – 1836",
    title: "Single Metropolitanate & Mid-19th Century Crisis",
    body: [
      "Following the Coonan Cross Oath of 1653 and the arrival of Mor Gregorios Abdul Jaleel in 1665, the Malankara Church was governed by a single Metropolitan across the Mar Thoma and Dionysius lines.",
      "By the early 19th century, growing population, Anglican CMS missionary influence, and Protestant reform disputes surrounding Palakkunnath Abraham Malpan and Mathews Mar Athanasius—despite the Orthodox reaffirmation in the Mavelikara Padiyola of 1836—prompted the Orthodox faithful to invite the Patriarch of Antioch to personally reorganize the Church.",
    ],
  },
  {
    period: "1875 – 1877",
    title: "Arrival of His Holiness Patriarch Ignatius Peter IV",
    body: [
      "Travelling via London and Madras accompanied by Mor Gregorios of Jerusalem, Patriarch Ignatius Peter IV arrived in Malankara in 1875 and stayed nearly a full year—visiting parishes, meeting clergy and faithful, resolving disputes, and establishing canonical diocesan order.",
    ],
  },
  {
    period: "June 1876 & August 1876",
    title: "The Mulamthuruthy Synod & Consecration of Holy Mooron",
    body: [
      "Convened in June 1876 at St. Thomas Marthoman Church, Mulamthuruthy ('The Second Jerusalem') with clergy and laity representatives from every parish under the Patriarch's presidency, the Synod affirmed West Syriac doctrinal and liturgical norms, acknowledged Patriarchal Supremacy through the Mulamthuruthy Padiyola, formed the democratic Syrian Christian Association, and codified disciplinary measures.",
      "On 27 August 1876, Patriarch Peter IV consecrated the Holy Mooron (Chrism) in India for the first time in history—an exclusively patriarchal sacramental act, later repeated at Mulamthuruthy in 1911 by Patriarch Ignatius Abdulla II.",
    ],
  },
];

export const MULAMTHURUTHY_RESOLUTIONS = [
  {
    title: "Affirmation of the Orthodox Faith",
    text: "Resolved that the Malankara Church closely adhere to the West Syriac doctrinal, liturgical, and disciplinary norms of the Syriac Orthodox Church.",
  },
  {
    title: "Acknowledgment of Patriarchal Supremacy",
    text: "Formally declared spiritual and canonical subjection to the Patriarch of Antioch through a signed Padiyola codifying the apostolic bond.",
  },
  {
    title: "Formation of the Syrian Christian Association",
    text: "Established a representative democratic administrative body combining hierarchical authority with conciliar participation of the laity.",
  },
  {
    title: "Disciplinary and Pastoral Measures",
    text: "Adopted clear canons for parish life ordering, clerical conduct, and the spiritual welfare of every community.",
  },
];

export const MULAMTHURUTHY_PADIYOLA_QUOTE =
  "\"Obeying your Holiness Kalpana... we have assembled... and we heard of our Holiness Circular Kalpana, read publicly on the occasion of the inauguration of the Synod, asking us to codify measures to the effect that we may be firm in the Orthodox faith and in the obedience to the commands from the Throne of Antioch.\"";

export const SEVEN_ORIGINAL_DIOCESES: DioceseAppointmentRow[] = [
  {
    diocese: "Kollam Diocese (Thiruvithamcode to Mavelikara)",
    bishop: "Pulikkottil Joseph Mar Dionysius V (Malankara Metropolitan, cons. 1865)",
  },
  {
    diocese: "Niranam Diocese",
    bishop: "Chathuruthy Geevarghese Mar Gregorios (St. Gregorios of Parumala)",
  },
  {
    diocese: "Thumpamon Diocese",
    bishop: "Konat Mar Julius",
  },
  {
    diocese: "Kottayam Diocese",
    bishop: "Kadavil Mar Athanasius",
  },
  {
    diocese: "Kandanad Diocese",
    bishop: "Murimattath Mar Ivanios",
  },
  {
    diocese: "Kochi Diocese",
    bishop: "Karottuveetil Semavun Mar Dionysius",
  },
  {
    diocese: "Angamaly Diocese",
    bishop: "Ambattu Mar Coorilos",
  },
];

export const DIOCESAN_SIGNIFICANCE_POINTS = [
  {
    title: "Prevention of Congregationalism",
    text: "Assigned every parish to a specific diocese and bishop so no individual congregation could claim autonomy outside episcopal oversight.",
  },
  {
    title: "Clear Hierarchical Lines",
    text: "Defined exact territorial competence for each metropolitan within an episcopal college accountable to the Patriarch, replacing undefined sole authority.",
  },
  {
    title: "Episcopal Accountability",
    text: "Anchored every consecration at St. Thomas Church, North Paravur with registered agreements affirming canonical obedience to the Throne of Antioch.",
  },
  {
    title: "Efficient Pastoral Care",
    text: "Enabled bishops to focus pastoral ministry deeply within clear boundaries rather than over contested or undefined populations.",
  },
  {
    title: "Permanent Patriarchal Foundation",
    text: "Rooted Malankara's canonical governance permanently in patriarchal jurisdiction rather than the personal authority of any single metropolitan.",
  },
];

export const PARUMALA_HIGHLIGHTS = [
  "Born 15 June 1848 at Mulamthuruthy; youngest of the bishops consecrated at North Paravur and affectionately called 'Kochu Thirumeni'.",
  "Served as Patriarch Ignatius Peter IV's secretary and translator throughout the 1875–1877 visitation before taking charge of Niranam Diocese at Parumala.",
  "Led the newly consecrated bishops in a solemn 40-day fasting vigil at Vettickal Dayara, ushering in ordered spiritual renewal and clergy formation.",
  "Founded schools at Kunnamkulam, Mulamthuruthy, Niranam, Thumpamon, and Thiruvalla open to all without discrimination of gender or religion.",
  "Undertook a pilgrimage to the Holy Land in 1895 and authored 'Oorslem Yathra Vivaranam', the earliest printed Malayalam travelogue.",
  "Passed away on 2 November 1902 and was inscribed in the Fifth Diptych of the Syriac Orthodox Church in 1987 as the first canonized saint of Malankara.",
];

export const CATHOLICI_HISTORY: CatholicosHistoryRow[] = [
  {
    name: "Baselios Augen I",
    period: "1964–1975 (deposed by Syriac Orthodox Synod)",
  },
  {
    name: "Baselios Paulose II",
    period: "1975–1996",
  },
  {
    name: "Baselios Thomas I",
    period: "2002–2024",
  },
  {
    name: "Baselios Joseph",
    period: "2025–present",
  },
];

export const PRESENT_DIOCESAN_GROUPS: DiocesanRegionGroup[] = [
  {
    id: "kerala",
    label: "Dioceses in Kerala (12)",
    heading: "Dioceses in Kerala",
    note: "Administered under the Catholicos of India within the overall jurisdiction of the Holy See of Antioch.",
    rows: [
      { diocese: "Kollam Diocese", bishop: "H.G. Mor Thevodosios Mathews" },
      {
        diocese: "Niranam Diocese",
        bishop: "H.G. Mor Coorilos Geevarghese (Asst: H.G. Mor Barnabas Geevarghese)",
      },
      { diocese: "Thumpamon Diocese", bishop: "H.G. Mor Militheos Yuhanon" },
      { diocese: "Kottayam Diocese", bishop: "H.G. Mor Themothios Thomas" },
      { diocese: "Kandanad Diocese", bishop: "H.G. Mor Ivanios Mathews" },
      { diocese: "Angamaly – Perumbavoor Region", bishop: "H.G. Mor Aphrem Mathews" },
      { diocese: "Angamaly – High Range Region", bishop: "H.G. Mor Athanasius Elias" },
      { diocese: "Angamaly – Kothamangalam Region", bishop: "H.G. Mor Julios Elias" },
      { diocese: "Kozhikode Diocese", bishop: "H.G. Mor Irenious Paulose" },
      { diocese: "Thrissur Diocese", bishop: "H.G. Mor Cleemis Kuriakose" },
      { diocese: "Idukki Diocese", bishop: "H.G. Mor Philaxinos Zakkaria" },
      { diocese: "Malabar Diocese", bishop: "H.G. Mor Stephanos Geevarghese" },
    ],
  },
  {
    id: "special",
    label: "Special Ecclesiastical Units (2)",
    heading: "Special Ecclesiastical Units in Kerala",
    note: "The Simhasana Churches (Throne Churches) hold special historical ties directly with the Patriarchate; the Evangelistic Association of the East (Pourasthya Suvisesha Samagam) serves as the Church's missionary arm.",
    rows: [
      {
        diocese: "Simhasana Churches",
        bishop:
          "H.G. Mor Dionysius Geevarghese, H.G. Mor Dioscoros Kuriakose, H.G. Mor Athanasius Geevarghese",
      },
      {
        diocese: "EAE (Evangelistic Assoc. of the East)",
        bishop: "H.G. Mor Chrysostomos Markose",
      },
    ],
  },
  {
    id: "india",
    label: "Outside Kerala — India (4)",
    heading: "Dioceses Outside Kerala (India)",
    note: "Dioceses and mission territories serving faithful across India outside Kerala.",
    rows: [
      { diocese: "Delhi Diocese", bishop: "H.G. Mor Eusebius Kuriakose" },
      { diocese: "Bangalore & Mylapore Dioceses", bishop: "H.G. Mor Osthathios Isaac" },
      { diocese: "Honavar Mission", bishop: "H.G. Mor Anthonios Yacob" },
      { diocese: "Chennai Mission", bishop: "H.G. Mor Alexanthrayos Thomas" },
    ],
  },
  {
    id: "global",
    label: "Outside India — Global (5)",
    heading: "Dioceses Outside India",
    note: "The Knanaya Archdiocese, Simhasana Churches, EAE, North American Archdiocese, and Europe Archdiocese operate directly under the Patriarch of Antioch, alongside Patriarchal Vicariates worldwide.",
    rows: [
      { diocese: "USA & Canada Diocese", bishop: "H.G. Mor Titus Yeldho" },
      { diocese: "Europe Diocese", bishop: "H.G. Mor Theophilos Kuriakose" },
      { diocese: "Jerusalem & Midhyan Diocese", bishop: "H.G. Mor Themotheos Mathews" },
      { diocese: "Australia & New Zealand", bishop: "Patriarchal Vicariate" },
      { diocese: "Persian Gulf", bishop: "Patriarchal Vicariate" },
    ],
  },
];

export const HIERARCHY_CHAIN: HierarchyTier[] = [
  {
    rank: "First",
    title: "The Patriarch of Antioch and All the East",
    description:
      "Supreme Head of the Universal Syriac Orthodox Church, with exclusive authority over the creation of dioceses, consecration of the Catholicos, Holy Mooron, and all matters of supreme jurisdiction.",
  },
  {
    rank: "Second",
    title: "The Catholicos of India (Maphrian)",
    description:
      "Head of the Church in India, second in rank after the Patriarch; presides over the Holy Episcopal Synod and is ordained by and accountable to the Patriarch.",
  },
  {
    rank: "Synodal",
    title: "The Holy Episcopal Synod",
    description:
      "The collective body of all metropolitans and bishops governing the Church's spiritual and administrative affairs under the presidency of the Catholicos.",
  },
  {
    rank: "Diocesan",
    title: "Diocesan Metropolitans / Bishops",
    description:
      "Each metropolitan governs his territorial diocese with pastoral and sacramental authority, appointed by or with the approval of the Patriarch.",
  },
  {
    rank: "Parish Clergy",
    title: "Priests (Cor-Episcopos, Ramban, Kashisho)",
    description:
      "Ordained parish clergy ministering the Word and Holy Sacraments within their parishes under their diocesan bishop.",
  },
  {
    rank: "Faithful",
    title: "Deacons and the Laity",
    description:
      "The liturgical ministers and baptized faithful who constitute the living Body of Christ in every congregation.",
  },
];

export const ECCLESIOLOGICAL_DISCLOSURES: OrganizationSectionText[] = [
  {
    id: "apostolic-succession",
    heading: "Preserving Apostolic Succession and Unity",
    paragraphs: [
      "The diocesan structure ensures that every parish and faithful member is visibly connected through an unbroken hierarchical chain to the apostolic See of Antioch. Because the bishop derives authority through episcopal consecration in apostolic succession as principal celebrant of the sacraments, valid ordination, the consecration of the Holy Qurbono, and authoritative proclamation of Orthodox teaching remain inseparable from this canonical bond.",
    ],
  },
  {
    id: "safeguard-schism",
    heading: "Safeguarding Against Schism and Congregationalism",
    paragraphs: [
      "Malankara history has repeatedly shown the spiritual harm, litigation, and division caused whenever bishops claim independent authority apart from the Patriarchal See or parishes claim autonomy from episcopal oversight. As the Church consistently affirms, a bishop in the East outside communion with the Patriarch of Antioch is canonically invalid.",
      "Clear lines of canonical accountability leading ultimately to the Patriarch preserve unity and protect congregations from fragmenting into isolated entities.",
    ],
  },
  {
    id: "living-legacy",
    heading: "The Living Legacy of the Patriarchal Reorganization",
    paragraphs: [
      "For the Jacobite Syriac Orthodox Church, the patriarchal reorganization of 1876 is a living constitutional foundation. Both the diocesan framework and the role of the Catholicos trace back to the canonical act of Patriarch Ignatius Peter IV—articulating an enduring ecclesial identity rooted in the Antiochene tradition, ancient canons, and universal Oriental Orthodox fellowship.",
    ],
  },
];

export const INTERACTIVE_TIMELINE: TimelineMilestone[] = [
  {
    id: "ad-52",
    year: "52 AD",
    shortLabel: "Apostolic Arrival",
    title: "St. Thomas Plants the Faith in Malankara",
    image: "/images/jacobite/saint-thomas.png",
    imageAlt: "Iconographic emblem of St. Thomas the Apostle",
    paragraphs: [
      "According to the ancient and unbroken tradition of the St. Thomas Christians of Kerala, the Apostle Thomas arrived at Maliankara (Cranganore) in 52 AD and established seven apostolic communities that formed the nucleus of the Indian Church.",
      "From its earliest centuries, this community preserved the West Syriac liturgical heritage and maintained living ecclesiastical communion with the Holy See of Antioch.",
    ],
    highlights: [
      { title: "Seven Apostolic Churches", detail: "Maliankara (Kodungalloor), Palayoor, Kottakkavu (North Paravur), Kokkamangalam, Chayal (Nilackel), Niranam, and Kollam." },
      { title: "Origin of Malankara", detail: "From Malayalam 'Mala' (hill) and 'Ankara' (region), denoting the Christian communities of the Kerala coast." },
    ],
  },
  {
    id: "ad-825",
    year: "c. 825 AD",
    shortLabel: "Syrian Fathers",
    title: "Arrival of Mor Shabor & Mor Aphroth",
    image: "/images/jacobite/patriarchate-3.jpg",
    imageAlt: "Liturgical procession within the Syriac Orthodox sanctuary",
    paragraphs: [
      "In the early centuries, bishops from the Middle East journeyed to serve the faithful in Malankara. The arrival of the Syrian fathers Mor Shabor and Mor Aphroth around 825 AD, accompanied by the merchant Iyob and Syrian prelates, deeply strengthened the Church's bonds with the Syriac Orthodox tradition.",
      "Their annual feast continues to be celebrated across Jacobite Syrian parishes as a living testimony to the unbroken Antiochene heritage.",
    ],
  },
  {
    id: "1653-1836",
    year: "1653–1836",
    shortLabel: "Single Metropolitanate",
    title: "Coonan Cross Oath & Mid-19th Century Crisis",
    image: "/images/jacobite/gallery-3.jpg",
    imageAlt: "Patriarchal address before bishops and faithful",
    paragraphs: [
      "Following the Coonan Cross Oath of 1653 and the arrival of Mor Gregorios Abdul Jaleel in 1665, the Malankara Church was governed by a single Metropolitan across the Mar Thoma and Dionysius lines.",
      "By the early 19th century, growing population, Anglican CMS missionary influence, and reform disputes surrounding Palakkunnath Abraham Malpan and Mathews Mar Athanasius challenged Orthodox identity. Though the Mavelikara Padiyola of 1836 reaffirmed Antiochene faith, the faithful invited the Patriarch of Antioch personally to restore lasting canonical order.",
    ],
  },
  {
    id: "1875-1877",
    year: "1875–1877",
    shortLabel: "Patriarchal Visit",
    title: "Arrival of H.H. Patriarch Ignatius Peter IV",
    image: "/images/jacobite/patriarch-peter-iv.png",
    imageAlt: "His Holiness Patriarch Ignatius Peter IV",
    paragraphs: [
      "Travelling via London and Madras accompanied by Mor Gregorios of Jerusalem, His Holiness Patriarch Ignatius Peter IV arrived in Malankara in 1875 and remained for nearly a full year.",
      "He visited churches extensively, met clergy and faithful, resolved internal disputes, and personally undertook a comprehensive structural and spiritual reorganization of the Church in India.",
    ],
  },
  {
    id: "june-1876",
    year: "June 1876",
    shortLabel: "Mulamthuruthy Synod",
    title: "The Historic Mulamthuruthy Synod",
    image: "/images/jacobite/synod-malankara.jpg",
    imageAlt: "Holy Episcopal Synod gathered before the altar",
    paragraphs: [
      "Presided over by Patriarch Ignatius Peter IV at St. Thomas Marthoman Church, Mulamthuruthy ('The Second Jerusalem'), clergy and laity representatives from every parish gathered to codify the faith, governance, and discipline of the Church.",
    ],
    highlights: [
      { title: "Affirmation of Orthodox Faith", detail: "Strict adherence to West Syriac doctrinal, liturgical, and disciplinary norms." },
      { title: "Patriarchal Supremacy", detail: "Formally codified spiritual and canonical subjection through the Mulamthuruthy Padiyola." },
      { title: "Syrian Christian Association", detail: "Established representative democratic governance uniting hierarchy and laity." },
      { title: "Pastoral Discipline", detail: "Adopted clear canons for parish life ordering and clerical conduct." },
    ],
    quote: {
      text: "\"Obeying your Holiness Kalpana... we have assembled... and we heard of our Holiness Circular Kalpana, read publicly on the occasion of the inauguration of the Synod, asking us to codify measures to the effect that we may be firm in the Orthodox faith and in the obedience to the commands from the Throne of Antioch.\"",
      citation: "Opening Affirmation of the Mulamthuruthy Padiyola (1876)",
    },
  },
  {
    id: "aug-1876",
    year: "Aug 1876",
    shortLabel: "Holy Mooron & 7 Dioceses",
    title: "First Holy Mooron in India & Seven Dioceses",
    image: "/images/jacobite/gallery-2.jpg",
    imageAlt: "Episcopal consecration ceremony inside the sanctuary",
    paragraphs: [
      "On 27 August 1876, Patriarch Ignatius Peter IV consecrated the Holy Mooron (Sacred Chrism) in India for the first time in history—later repeated at Mulamthuruthy in 1911 by Patriarch Ignatius Abdulla II.",
      "Exercising exclusive patriarchal authority, he also divided Malankara into seven territorial dioceses and consecrated six bishops at St. Thomas Church, North Paravur (after obtaining registered agreements), uniting them with Pulikkottil Joseph Mar Dionysius V (cons. 1865).",
    ],
    highlights: [
      { title: "St. Gregorios of Parumala", detail: "Youngest bishop consecrated ('Kochu Thirumeni', 1848–1902), led the 40-day Vettickal Dayara vigil, founded schools, authored 'Oorslem Yathra Vivaranam', and was canonized in 1987." },
    ],
  },
  {
    id: "1910",
    year: "1910",
    shortLabel: "Knanaya Archdiocese",
    title: "Establishment of the Knanaya Archdiocese",
    image: "/images/jacobite/gallery-7.jpg",
    imageAlt: "Metropolitans gathered during synodal deliberation",
    paragraphs: [
      "In 1910, the Patriarchate established the Knanaya Archdiocese, recognizing the distinct endogamous heritage of the Knanaya community whose ancestors migrated from the Middle East under Knai Thoma in 345 AD.",
      "Its jurisdiction extends to Knanaya Jacobite faithful worldwide, and its Archbishop serves as a member of the Universal Syriac Orthodox Synod.",
    ],
  },
  {
    id: "1964",
    year: "1964",
    shortLabel: "Catholicate Restored",
    title: "Re-establishment of the Maphrianate in India",
    image: "/images/jacobite/gallery-1.jpg",
    imageAlt: "Apostolic unity between the Patriarchate and Catholicate",
    paragraphs: [
      "Originally founded in 629 AD at Tigrit (Tagrit), Persia under St. Marutha and later centered at St. Matthew's Dayro in Mosul, Iraq, the Maphrianate of the East was abolished in 1860 at Deyrul'al Zafran under Patriarch Ignatius Ya'qub II.",
      "In 1964, the Universal Synod at Kottayam presided over by Patriarch Mor Ignatius Ya'qub III re-established this ancient office in India (designated Catholicos of India in 2002), headquartered today at Patriarch Ignatius Zakka I Iwas Centre, Puthencruz.",
    ],
  },
  {
    id: "2025",
    year: "2025",
    shortLabel: "Present Day",
    title: "Elevation of H.B. Mor Baselios Joseph",
    image: "/images/jacobite/catholicos-baselios-joseph.png",
    imageAlt: "His Beatitude Aboon Mor Baselios Joseph",
    paragraphs: [
      "On 25 March 2025 at St. Mary's Patriarchal Cathedral, Atchaneh, Lebanon, His Holiness Moran Mor Ignatius Aphrem II elevated His Beatitude Aboon Mor Baselios Joseph as Catholicos of India (Maphrian).",
      "Presiding over the Holy Episcopal Synod in India as the Patriarch's deputy, he shepherds dioceses across Kerala, India, and the global diaspora in unbroken communion with the See of Antioch.",
    ],
  },
];

export const KEY_INSTITUTIONS = [
  {
    id: "msots",
    title: "Malankara Syrian Orthodox Theological Seminary (MSOTS)",
    location: "Udayagiri (Vettickal), near Mulamthuruthy",
    description:
      "The central theological seminary forming clergy across every diocese in Syriac Orthodox theology, West Syriac liturgy, church history, canon law, and pastoral ministry.",
    href: "/organization#timeline-option-1",
    actionLabel: "Explore Church Heritage",
    image: "/images/jacobite/gallery-6.jpg",
  },
  {
    id: "mjssa",
    title: "Malankara Jacobite Syrian Sunday School Association (MJSSA)",
    location: "Across All Dioceses",
    description:
      "Dedicated to the catechetical formation, Syriac liturgy education, and scriptural nurturing of children and young believers across parishes worldwide.",
    href: "/community#mjssa",
    actionLabel: "Explore MJSSA",
    image: "/images/jacobite/mjssa-logo.png",
  },
  {
    id: "youth-assoc",
    title: "Malankara Jacobite Syrian Youth Association",
    location: "Parish, Diocesan & Central Levels",
    description:
      "Engaging young people in liturgical worship, Bible study, leadership, camps, media outreach, and charitable service within Church life.",
    href: "/community#youth",
    actionLabel: "Explore Youth Association",
    image: "/images/jacobite/gallery-12.jpg",
  },
  {
    id: "vanitha-samajam",
    title: "Martha Mariam Vanitha Samajam",
    location: "Diocesan & Parish Units",
    description:
      "The Church's women's fellowship cultivating prayer, family spiritual life, mutual care, and charitable outreach in every diocese.",
    href: "/community#samajam",
    actionLabel: "Explore Vanitha Samajam",
    image: "/images/jacobite/gallery-11.jpg",
  },
];
