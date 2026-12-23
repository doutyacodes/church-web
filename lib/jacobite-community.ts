export interface FellowshipObjective {
  title: string;
  description: string;
}

export interface CommunityOrganization {
  id: "youth" | "mjssa" | "samajam";
  shortLabel: string;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  emblem?: string;
  emblemAlt?: string;
  sourceUrl: string;
  headquarters: string;
  foundedNote: string;
  intro: string[];
  history: string[];
  motto?: string;
  scripture: {
    quote: string;
    reference: string;
  };
  objectivesHeading: string;
  objectives: FellowshipObjective[];
  structureHeading: string;
  structure: string;
  listHeading: string;
  listItems: string[];
  listFootnote?: string;
  vision: string;
  closingVerse?: {
    quote: string;
    reference: string;
  };
}

export const COMMUNITY_ORGANIZATIONS: CommunityOrganization[] = [
  {
    id: "youth",
    shortLabel: "Youth Association",
    name: "Youth Association",
    subtitle: "The official youth wing of the Jacobite Syriac Orthodox Church",
    image: "/images/jacobite/gallery-3.jpg",
    imageAlt: "Youth and faithful gathered in fellowship at the Church",
    sourceUrl: "https://www.jacobitesyrianchurch.org/youth.html",
    headquarters: "Puthencruz, Ernakulam District, Kerala, India",
    foundedNote: "Organized in the early 20th century",
    intro: [
      "The Youth Association of the Malankara Jacobite Syrian Christian Church is the official youth wing of the Jacobite Syrian Christian Church under the Holy See of Antioch and All the East.",
      "This dynamic movement brings together the young men and women of the Church to strengthen their faith, deepen their spiritual life, and actively participate in the mission and ministry of the Holy Church. Rooted in the ancient Apostolic tradition, the Association serves as a vibrant platform for faith formation, fellowship, and service.",
    ],
    history: [
      "The idea of a dedicated youth organization within the Jacobite Syrian Christian Church was born in the early 20th century, as the Church recognized the need to channel the energy and potential of its youth towards spiritual and social renewal.",
      "Under the visionary leadership of committed clergy and laity, the Youth Association was formally organized to unite young people across parishes and dioceses under one spiritual and administrative structure. Today, it functions actively in almost every parish in India and abroad, forming a bridge between the Church's sacred tradition and the aspirations of modern Christian youth.",
    ],
    scripture: {
      quote:
        "Let no one despise your youth, but be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity.",
      reference: "1 Timothy 4:12",
    },
    objectivesHeading: "Objectives & Mission",
    objectives: [
      {
        title: "Spiritual Growth",
        description:
          "Strengthening the youth in faith through prayer, worship, and study of the Holy Bible.",
      },
      {
        title: "Leadership Development",
        description:
          "Training young people for active participation in the mission and administration of the Church.",
      },
      {
        title: "Social Commitment",
        description:
          "Encouraging charitable, cultural, and educational activities for the welfare of society.",
      },
      {
        title: "Unity and Fellowship",
        description:
          "Building a sense of communion among the youth within parishes, dioceses, and the global Jacobite community.",
      },
      {
        title: "Faith Formation",
        description:
          "Teaching the traditions, liturgy, and history of the Syriac Orthodox Church, fostering pride in its Apostolic heritage.",
      },
    ],
    structureHeading: "Structure & Organization",
    structure:
      "The Youth Association functions at three levels — Parish, Diocesan, and Central — under the spiritual leadership of the Catholicos of India. Each parish has its own youth unit, led by elected office bearers and the vicar as the spiritual guide. Diocesan committees coordinate local activities, while the Central Committee at Puthencruz oversees the movement's direction and programs.",
    listHeading: "Major Activities",
    listItems: [
      "Bible studies, retreats, and prayer meetings",
      "Leadership training and youth camps",
      "Seminars and workshops on faith, morality, and current issues",
      "Cultural events and talent competitions",
      "Social service and charitable outreach to the poor and needy",
      "Support to Church activities, feasts, pilgrimages, and missions",
      "Publications and digital media outreach to inspire faith among youth",
    ],
    listFootnote:
      "Annual youth conferences, retreats, and leadership training programs are organized under the guidance of bishops and clergy, fostering unity and spiritual revival among the youth.",
    vision:
      "Looking forward, the Association envisions expanding its mission through digital evangelism, global youth networking, and community development initiatives, ensuring that the faith and legacy of the Syriac Orthodox Church continue to shine in every generation.",
    closingVerse: {
      quote: "I can do all things through Christ who strengthens me.",
      reference: "Philippians 4:13",
    },
  },
  {
    id: "mjssa",
    shortLabel: "MJSSA (Sunday School)",
    name: "Malankara Jacobite Syrian Sunday School Association",
    subtitle: "Christian education and faith formation for children and youth since 1920",
    image: "/images/jacobite/gallery-8.jpg",
    imageAlt: "Worship and liturgical life nurturing the younger generation",
    emblem: "/images/jacobite/mjssa-logo.png",
    emblemAlt: "Official emblem of the Malankara Jacobite Syrian Sunday School Association",
    sourceUrl: "https://www.jacobitesyrianchurch.org/mjssa.html",
    headquarters: "Puthencruz, Ernakulam District, Kerala, India",
    foundedNote: "Established in 1920",
    intro: [
      "The Malankara Jacobite Syrian Sunday School Association (MJSSA) is the official Sunday School wing of the Jacobite Syrian Orthodox Church under the Holy Apostolic See of Antioch and All the East. It plays a vital role in nurturing the spiritual life of our younger generation, helping them grow in the true faith, traditions, and teachings of the Syriac Orthodox Church.",
      "Founded with the blessing and vision of the Church hierarchy, MJSSA serves as a beacon of Christian education, imparting both biblical knowledge and the heritage of the ancient faith that traces its apostolic origin to St. Peter, the Chief of the Apostles.",
    ],
    history: [
      "The roots of organized Sunday School work within the Jacobite Syrian Church in India date back to the early 20th century. With the growing need to provide systematic Christian education to children and youth, MJSSA was officially established in 1920.",
      "Since then, MJSSA has expanded across the dioceses of the Church, establishing units in almost every parish within India and abroad. Today, thousands of children study under the banner of MJSSA, guided by dedicated teachers and clergy, continuing a century-old mission of spiritual formation.",
    ],
    scripture: {
      quote:
        "Train up a child in the way he should go; and when he is old, he will not depart from it.",
      reference: "Proverbs 22:6",
    },
    objectivesHeading: "Vision & Mission",
    objectives: [
      {
        title: "True Orthodox Faith",
        description:
          "Nurture children in the true Orthodox faith and love of Jesus Christ.",
      },
      {
        title: "Scripture & Tradition",
        description:
          "Instill Christian values rooted in Holy Scripture and Church Tradition.",
      },
      {
        title: "Liturgical Heritage",
        description:
          "Preserve and promote the rich liturgical and spiritual heritage of the Syriac Orthodox Church.",
      },
      {
        title: "Faithful Witnesses",
        description:
          "Prepare faithful and responsible members of the Church who live according to the Gospel in their daily lives.",
      },
    ],
    structureHeading: "Structure & Graded Curriculum",
    structure:
      "MJSSA functions under the direct guidance of the Sunday School Board constituted by the Patriarchal Delegate and the Holy Episcopal Synod. Each diocese has its own Sunday School organization headed by a diocesan director and dedicated teachers. The curriculum follows a graded syllabus from Kindergarten to the 12th Standard covering the Old and New Testaments, faith and doctrine, Church history, liturgical practices, moral formation, prayers, hymns, and Syriac traditions. Textbooks are published and distributed by the MJSSA headquarters at Puthencruz.",
    listHeading: "Activities & Events",
    listItems: [
      "Annual competitions in elocution, quiz, storytelling, and Bible knowledge",
      "Vacation Bible Schools (VBS) across parishes",
      "Teacher orientation camps and seminars",
      "Spiritual retreats and faith conventions",
      "Publication of textbooks and study guides",
      "Charitable and social outreach activities",
    ],
    listFootnote:
      "Regular teacher training programs, examinations, and annual conferences ensure the academic and spiritual quality of teaching across all dioceses.",
    vision:
      "With the grace of God and the prayers of the Holy Fathers, MJSSA envisions expanding its mission through digital learning platforms, multilingual resources, and global coordination among diaspora parishes — ensuring that the heritage of the Syriac Orthodox faith endures and flourishes in every generation.",
  },
  {
    id: "samajam",
    shortLabel: "Vanitha Samajam",
    name: "Martha Mariyam Vanitha Samajam",
    subtitle: "The official women's organization named after St. Mary, the Mother of God",
    image: "/images/jacobite/gallery-6.jpg",
    imageAlt: "Women and families gathered together in parish fellowship",
    sourceUrl: "https://www.jacobitesyrianchurch.org/samajam.html",
    headquarters: "Puthencruz, Kerala, India",
    foundedNote: "United under the direct patronage of the Catholicos of India",
    intro: [
      "The Martha Mariyam Vanitha Samajam is the official women's organization of the Jacobite Syrian Christian Church, working under the spiritual guidance of the Catholicos of India and the Holy Episcopal Synod. Named after the Blessed St. Mary (Martha Mariyam), the Mother of God, this association serves as a vibrant spiritual fellowship that inspires women to grow in faith, service, and devotion.",
      "The Samajam plays a central role in uniting women of the Church to participate actively in the mission of Christ — in the family, the parish, and society at large.",
    ],
    history: [
      "The Martha Mariyam Vanitha Samajam traces its origins to the early 20th century, during a period of growing spiritual and social renewal within the Jacobite Syrian Church. Recognizing the essential role of women in nurturing Christian families and strengthening parish life, the Church encouraged the formation of organized women's groups at the parish and diocesan levels.",
      "Eventually, the various local associations were united under one official organization functioning under the direct patronage of the Catholicos of India. Today, the Samajam has active units in almost every parish across India and abroad, continuing its mission of faith, service, and charity.",
    ],
    motto: "Faith in Action through Love and Service.",
    scripture: {
      quote:
        "Behold the handmaid of the Lord; be it unto me according to thy word.",
      reference: "Luke 1:38",
    },
    objectivesHeading: "Objectives & Mission",
    objectives: [
      {
        title: "Spiritual Growth",
        description:
          "Deepening faith through prayer, study of the Holy Bible, and participation in the liturgical life of the Church.",
      },
      {
        title: "Family Strengthening",
        description:
          "Encouraging Christian values in homes and raising children in the fear and love of God.",
      },
      {
        title: "Charitable Work",
        description:
          "Engaging in acts of mercy — supporting the poor, sick, and needy in the community.",
      },
      {
        title: "Education and Awareness",
        description:
          "Organizing seminars and classes on theology, Church history, and moral living.",
      },
      {
        title: "Leadership and Service",
        description:
          "Training women for active participation in parish and diocesan ministries.",
      },
    ],
    structureHeading: "Structure & Patronage",
    structure:
      "Each parish of the Jacobite Syrian Christian Church has a Vanitha Samajam unit functioning under the guidance of the parish priest. These units are organized at diocesan and central levels under an elected body and the spiritual supervision of the bishops. The Central Committee at Puthencruz coordinates programs and ensures unity in teaching and practice throughout the parishes.",
    listHeading: "Major Activities",
    listItems: [
      "Weekly prayer meetings and Bible study sessions",
      "Spiritual retreats and conventions for women",
      "Catechism and Sunday School support",
      "Visiting the sick, elderly, and needy",
      "Charity and welfare programs",
      "Participation in parish feasts and Church celebrations",
      "Publication of devotional literature and magazines",
    ],
    listFootnote:
      "Annual conferences, training camps, and leadership programs encourage the active involvement of women in Church life and mission.",
    vision:
      "Looking to the future, the Samajam continues to expand its mission — embracing modern tools of communication, digital prayer groups, and charitable initiatives — while preserving the timeless faith and traditions of the Syriac Orthodox Church.",
    closingVerse: {
      quote:
        "Charm is deceitful and beauty is passing, but a woman who fears the Lord, she shall be praised.",
      reference: "Proverbs 31:30",
    },
  },
];
