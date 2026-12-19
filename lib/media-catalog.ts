export interface EpisodePart {
  part: number;
  title: string;
  duration: string;
  speaker: string;
  description: string;
  image: string;
}

export interface MediaSeriesEntry {
  slug: string;
  category:
    | "messages"
    | "lifegroups"
    | "stories"
    | "switch"
    | "loop"
    | "konnect"
    | "crosstown"
    | "early-childhood";
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  image: string;
  overlayTint: string;
  badge?: string;
  tags: string[];
  discussionQuestions: string[];
  parts: EpisodePart[];
}

export interface PodcastEpisode {
  number: number;
  slug: string;
  title: string;
  topic:
    | "Habits & Goals"
    | "Decision-Making"
    | "Leading Yourself"
    | "Communication"
    | "Team Culture"
    | "Productivity";
  duration: string;
  date: string;
  summary: string;
  image: string;
}

export const MEDIA_SERIES_CATALOG: MediaSeriesEntry[] = [
  // ---- MESSAGE SERIES ----
  {
    slug: "come-to-worship",
    category: "messages",
    title: "Come to Worship",
    subtitle: "Christmas Series",
    tagline: "Discover the hope and joy of Christmas.",
    description:
      "Christmas is more than a busy season—it’s an invitation to pause, reflect, and worship the God who came near. Join us as we celebrate the true meaning of Christmas together.",
    image: "/images/media/series-light.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(138,14,24,0.72), rgba(45,6,12,0.84))",
    tags: ["Christmas", "Worship", "Hope"],
    discussionQuestions: [
      "What distracts you most from slowing down and worshipping during the holiday season?",
      "How does remembering God’s faithfulness change the way you approach what’s ahead?",
      "Who is one person you can invite to experience hope with you this week?",
    ],
    parts: [
      {
        part: 1,
        title: "There’s a Reason We Lift Our Hands",
        duration: "34:09",
        speaker: "Pastor Craig Groeschel",
        description:
          "Discover why worship isn’t just something we sing—it’s a posture of trust that shifts our focus from our fears to God’s promises.",
        image: "/images/media/series-light.jpg",
      },
      {
        part: 2,
        title: "Peace in the Middle of Noise",
        duration: "35:42",
        speaker: "Pastor Craig Groeschel",
        description:
          "Learn how Jesus brings lasting peace into crowded schedules, anxious minds, and uncertain seasons.",
        image: "/images/media/series-sunrise.jpg",
      },
      {
        part: 3,
        title: "Joy to the World",
        duration: "33:18",
        speaker: "Pastor Craig Groeschel",
        description:
          "Explore why the arrival of Jesus gives us a joy that circumstances cannot take away.",
        image: "/images/hero-christmas.jpg",
      },
    ],
  },
  {
    slug: "because-of-you",
    category: "messages",
    title: "Because of You",
    subtitle: "Generosity & Impact",
    tagline: "Your generosity is changing lives around the world.",
    description:
      "See how ordinary people taking courageous steps of generosity make an extraordinary eternal difference locally and globally.",
    image: "/images/media/series-ocean.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(0,82,136,0.68), rgba(4,34,62,0.82))",
    tags: ["Generosity", "Missions", "Purpose"],
    discussionQuestions: [
      "When has someone else’s generosity impacted your life or faith?",
      "What does it look like to live open-handedly with your time, talents, and resources?",
    ],
    parts: [
      {
        part: 1,
        title: "Living Open-Handed",
        duration: "34:54",
        speaker: "Pastor Craig Groeschel",
        description:
          "God doesn’t want something from you—He wants something for you. Discover the freedom of generous living.",
        image: "/images/media/series-ocean.jpg",
      },
      {
        part: 2,
        title: "Ripple Effect of Faith",
        duration: "36:12",
        speaker: "Pastor Jerry Hurley",
        description:
          "Every act of faithfulness creates ripples you may never see on this side of eternity.",
        image: "/images/media/community-sunset.jpg",
      },
    ],
  },
  {
    slug: "supernatural",
    category: "messages",
    title: "Supernatural",
    subtitle: "6-Part Series",
    tagline: "You’re not alone.",
    description:
      "Beneath what we can see and measure, there is a real spiritual realm. Learn how Scripture teaches us to recognize spiritual battles and walk confidently in God’s strength.",
    image: "/images/media/series-cosmic.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(72,22,120,0.68), rgba(20,8,44,0.82))",
    tags: ["Big Questions", "Spiritual Growth", "Bible"],
    discussionQuestions: [
      "Why do people often swing between ignoring the spiritual realm and obsessing over it?",
      "Which piece of spiritual armor in Ephesians 6 do you need most right now?",
    ],
    parts: [
      {
        part: 1,
        title: "The Supernatural Is Real (And You’ve Felt It)",
        duration: "34:33",
        speaker: "Pastor Craig Groeschel",
        description:
          "Step behind the curtain of the physical world and see what Scripture says about the unseen reality around us.",
        image: "/images/media/series-cosmic.jpg",
      },
      {
        part: 2,
        title: "The Power of Spiritual Armor",
        duration: "35:56",
        speaker: "Pastor Craig Groeschel",
        description:
          "You don’t fight for victory—you fight from victory. Learn how to stand firm in truth and prayer.",
        image: "/images/media/series-ocean.jpg",
      },
      {
        part: 3,
        title: "Discernment in a Confused World",
        duration: "34:54",
        speaker: "Pastor Craig Groeschel",
        description:
          "How to test every voice against God’s Word and follow the leading of the Holy Spirit.",
        image: "/images/media/series-sunrise.jpg",
      },
    ],
  },
  {
    slug: "words-to-live-by",
    category: "messages",
    title: "Words to Live By",
    subtitle: "Wisdom From Proverbs",
    tagline: "Ancient wisdom for everyday decisions.",
    description:
      "Small choices shape the direction of your life. Explore practical wisdom from Proverbs for relationships, finances, integrity, and speech.",
    image: "/images/media/series-sunrise.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(140,76,18,0.65), rgba(32,18,8,0.82))",
    tags: ["Wisdom", "Proverbs", "Daily Life"],
    discussionQuestions: [
      "What is one area of your life where you need godly wisdom before making your next move?",
    ],
    parts: [
      {
        part: 1,
        title: "Guard Your Heart, Guide Your Steps",
        duration: "32:45",
        speaker: "Pastor Craig Groeschel",
        description:
          "Direction—not intention—determines your destination. Learn how to build wise guardrails.",
        image: "/images/media/series-sunrise.jpg",
      },
    ],
  },
  {
    slug: "hope-in-the-dark",
    category: "messages",
    title: "Hope in the Dark",
    subtitle: "Finding Peace",
    tagline: "When life doesn’t make sense, God is still good.",
    description:
      "Walking through Habakkuk, discover how to bring honest doubts to God and hold onto unshakable hope even when answers haven’t come yet.",
    image: "/images/media/series-light.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(24,24,28,0.72), rgba(10,10,12,0.85))",
    tags: ["Hope", "Trust", "Anxiety"],
    discussionQuestions: [
      "How does Habakkuk show us it’s okay to bring raw, honest questions to God?",
    ],
    parts: [
      {
        part: 1,
        title: "When God Feels Silent",
        duration: "35:11",
        speaker: "Pastor Craig Groeschel",
        description:
          "Even when you can’t trace His hand, you can always trust His heart.",
        image: "/images/media/series-light.jpg",
      },
    ],
  },
  {
    slug: "first-things-first",
    category: "messages",
    title: "First Things First",
    subtitle: "Priorities & Purpose",
    tagline: "Put God first and watch everything else align.",
    description:
      "Discover how reordering your calendar, habits, and focus around God’s Kingdom transforms stress into peace.",
    image: "/images/media/series-ocean.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(16,94,116,0.7), rgba(8,36,48,0.85))",
    tags: ["Priorities", "Habits"],
    discussionQuestions: ["What currently gets the best of your time and energy?"],
    parts: [
      {
        part: 1,
        title: "Seek First the Kingdom",
        duration: "33:50",
        speaker: "Pastor Craig Groeschel",
        description: "Why order matters more than intensity when building your life.",
        image: "/images/media/series-ocean.jpg",
      },
    ],
  },
  {
    slug: "asking-for-a-friend",
    category: "messages",
    title: "Asking for a Friend",
    subtitle: "Honest Faith Questions",
    tagline: "Real answers to the tough questions everyone wonders.",
    description:
      "From faith and science to forgiveness and suffering, we tackle the questions people are sometimes afraid to ask out loud.",
    image: "/images/media/community-coffee.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(102,42,118,0.68), rgba(28,12,38,0.85))",
    tags: ["Big Questions", "Apologetics"],
    discussionQuestions: ["What question about faith have you wrestled with most?"],
    parts: [
      {
        part: 1,
        title: "Why Does a Good God Allow Pain?",
        duration: "36:20",
        speaker: "Pastor Craig Groeschel",
        description: "Looking honestly at suffering, free will, and God’s nearness.",
        image: "/images/media/community-coffee.jpg",
      },
    ],
  },
  {
    slug: "wake-up",
    category: "messages",
    title: "Wake Up",
    subtitle: "Spiritual Renewal",
    tagline: "Shake off spiritual autopilot and live fully alive.",
    description:
      "An energizing study on waking up to God’s calling and making every day count.",
    image: "/images/media/series-sunrise.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(180,68,24,0.68), rgba(44,14,8,0.86))",
    tags: ["Renewal", "Purpose"],
    discussionQuestions: ["Where do you feel God waking you up right now?"],
    parts: [
      {
        part: 1,
        title: "Out of Autopilot",
        duration: "31:48",
        speaker: "Pastor Craig Groeschel",
        description: "Move from routine faith into daily adventure with Jesus.",
        image: "/images/media/series-sunrise.jpg",
      },
    ],
  },
  {
    slug: "book-club",
    category: "messages",
    title: "Book Club",
    subtitle: "Letters of the Bible",
    tagline: "Short books of Scripture with huge impact.",
    description:
      "Dive into short New Testament letters that pack bold encouragement for everyday believers.",
    image: "/images/pages/bible-study.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(32,68,54,0.7), rgba(12,26,20,0.86))",
    tags: ["Bible", "Study"],
    discussionQuestions: ["Which verse stood out most in this study?"],
    parts: [
      {
        part: 1,
        title: "Philemon: The Power of Forgiveness",
        duration: "34:15",
        speaker: "Pastor Craig Groeschel",
        description: "How grace rebuilds broken relationships.",
        image: "/images/pages/bible-study.jpg",
      },
    ],
  },
  {
    slug: "love-killers",
    category: "messages",
    title: "Love Killers",
    subtitle: "Relationships",
    tagline: "Protect your closest relationships from hidden traps.",
    description:
      "Identify pride, comparison, and unspoken expectations before they erode love—and build healthy patterns instead.",
    image: "/images/media/community-family.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(146,24,52,0.68), rgba(40,8,16,0.86))",
    tags: ["Relationships", "Family"],
    discussionQuestions: ["Which relationship habit do you want to strengthen this week?"],
    parts: [
      {
        part: 1,
        title: "Comparison vs. Contentment",
        duration: "35:05",
        speaker: "Pastor Craig Groeschel",
        description: "Why gratitude is the antidote to comparison.",
        image: "/images/media/community-family.jpg",
      },
    ],
  },
  {
    slug: "jesus-always",
    category: "messages",
    title: "Jesus Always",
    subtitle: "Gospel Study",
    tagline: "Discover who Jesus is in every season of life.",
    description:
      "Fix your eyes on Jesus—the same yesterday, today, and forever—as we walk through the Gospels.",
    image: "/images/media/worship-hands.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(14,74,112,0.7), rgba(8,28,44,0.88))",
    tags: ["Jesus", "Gospels"],
    discussionQuestions: ["What aspect of Jesus’ character encourages you today?"],
    parts: [
      {
        part: 1,
        title: "The Compassion of Christ",
        duration: "34:28",
        speaker: "Pastor Craig Groeschel",
        description: "Seeing people the way Jesus sees them.",
        image: "/images/media/worship-hands.jpg",
      },
    ],
  },
  {
    slug: "at-the-movies",
    category: "messages",
    title: "At the Movies",
    subtitle: "Summer Classic",
    tagline: "Biblical truths illuminated through unforgettable stories.",
    description:
      "Every great story echoes themes of redemption, courage, and grace. Join us for practical truths inspired by beloved films.",
    image: "/images/media/worship-stage.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(44,20,64,0.72), rgba(14,8,24,0.88))",
    tags: ["Stories", "Culture"],
    discussionQuestions: ["What story recently reminded you of God’s grace?"],
    parts: [
      {
        part: 1,
        title: "Courage When It Counts",
        duration: "36:00",
        speaker: "Pastor Craig Groeschel",
        description: "Standing tall in faith when the pressure rises.",
        image: "/images/media/worship-stage.jpg",
      },
    ],
  },

  // ---- LIFEGROUPS ----
  {
    slug: "lg-sisters",
    category: "lifegroups",
    title: "Sisters 2026: Closer",
    subtitle: "6-Week Study",
    tagline: "Draw closer to God and each other.",
    description:
      "A six-week LifeGroup video study designed to help women build authentic community, deepen prayer, and walk in everyday confidence.",
    image: "/images/media/community-coffee.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(0,82,62,0.58), rgba(0,48,36,0.78))",
    tags: ["LifeGroups", "Community"],
    discussionQuestions: [
      "What does authentic community look like in this season of your life?",
      "How can your group pray for and support you this week?",
    ],
    parts: [
      {
        part: 1,
        title: "Sisters 2026: Closer — Session 1",
        duration: "14:22",
        speaker: "Life.Church Women",
        description: "Opening conversation on building meaningful, Christ-centered friendships.",
        image: "/images/media/community-coffee.jpg",
      },
    ],
  },
  {
    slug: "lg-better-together",
    category: "lifegroups",
    title: "Better Together",
    subtitle: "Community Series",
    tagline: "God created us for meaningful connection.",
    description:
      "Explore practical biblical steps for building trust, practicing encouragement, and growing spiritually alongside others.",
    image: "/images/media/community-sunset.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(16,66,52,0.55), rgba(8,36,28,0.78))",
    tags: ["LifeGroups", "Friendship"],
    discussionQuestions: ["Who has helped shape your faith journey?"],
    parts: [
      {
        part: 1,
        title: "Why We Need Each Other",
        duration: "12:40",
        speaker: "LifeGroups Team",
        description: "Seeing community as God’s design for spiritual growth.",
        image: "/images/media/community-sunset.jpg",
      },
    ],
  },
  {
    slug: "lg-foundations",
    category: "lifegroups",
    title: "Foundations of Faith",
    subtitle: "Discussion Guide",
    tagline: "Build your life on unshakable truth.",
    description:
      "A clear, welcoming LifeGroup series covering prayer, Scripture, baptism, and following Jesus daily.",
    image: "/images/media/community-family.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(12,72,58,0.58), rgba(6,34,28,0.78))",
    tags: ["Foundations", "Discipleship"],
    discussionQuestions: ["Which foundational spiritual habit would you like to grow in?"],
    parts: [
      {
        part: 1,
        title: "Knowing God Personally",
        duration: "15:10",
        speaker: "LifeGroups Team",
        description: "Understanding grace and daily relationship with Jesus.",
        image: "/images/media/community-family.jpg",
      },
    ],
  },
  {
    slug: "lg-marriage-study",
    category: "lifegroups",
    title: "Stronger Together",
    subtitle: "Couples Study",
    tagline: "Intentional habits for thriving marriages.",
    description:
      "Real stories and biblical wisdom for communication, grace, and unity in marriage.",
    image: "/images/pages/small-group-circle.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(22,62,50,0.58), rgba(8,28,22,0.8))",
    tags: ["Marriage", "LifeGroups"],
    discussionQuestions: ["How can you intentionally encourage your spouse this week?"],
    parts: [
      {
        part: 1,
        title: "Listening With Grace",
        duration: "13:55",
        speaker: "LifeGroups Team",
        description: "Turning everyday moments into connection.",
        image: "/images/pages/small-group-circle.jpg",
      },
    ],
  },

  // ---- STORIES (Life.Church Now) ----
  {
    slug: "lcn-reaching-cities",
    category: "stories",
    title: "How Malachi 3:10 Changed One Man’s Life | Corbin’s Story",
    subtitle: "Life.Church Now",
    tagline: "One faithful step changed everything.",
    description:
      "Hear how stepping out in trust reshaped Corbin’s finances, family, and purpose—and see what God is doing across our church.",
    image: "/images/media/community-sunset.jpg",
    overlayTint: "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
    badge: "LC NOW",
    tags: ["Stories", "Generosity"],
    discussionQuestions: ["Where is God inviting you to take a step of trust?"],
    parts: [
      {
        part: 1,
        title: "Corbin’s Story",
        duration: "06:18",
        speaker: "Life.Church Stories",
        description: "A true story of faith, surrender, and generosity.",
        image: "/images/media/community-sunset.jpg",
      },
    ],
  },
  {
    slug: "lcn-family-hope",
    category: "stories",
    title: "Experience Joy | Christmas 2026",
    subtitle: "Stories of Hope",
    tagline: "Finding community when it mattered most.",
    description:
      "Meet families whose lives were renewed through local church community and welcoming neighbors.",
    image: "/images/media/community-family.jpg",
    overlayTint: "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
    badge: "LC NOW",
    tags: ["Stories", "Hope"],
    discussionQuestions: ["Who showed you Christ’s love during a difficult season?"],
    parts: [
      {
        part: 1,
        title: "Experience Joy",
        duration: "05:44",
        speaker: "Life.Church Stories",
        description: "Stories of restoration and celebration.",
        image: "/images/media/community-family.jpg",
      },
    ],
  },
  {
    slug: "lcn-local-missions",
    category: "stories",
    title: "Serving Locally",
    subtitle: "Mission Partners",
    tagline: "Loving our neighbors in practical ways.",
    description:
      "Go behind the scenes with local mission partners serving schools, food pantries, and families.",
    image: "/images/pages/serve-volunteers.jpg",
    overlayTint: "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
    badge: "LC NOW",
    tags: ["Missions", "Serving"],
    discussionQuestions: ["How can we serve our local community together this month?"],
    parts: [
      {
        part: 1,
        title: "Hands and Feet in Our City",
        duration: "04:52",
        speaker: "Life.Church Missions",
        description: "Local impact made possible by volunteers.",
        image: "/images/pages/serve-volunteers.jpg",
      },
    ],
  },
  {
    slug: "lcn-baptism-weekend",
    category: "stories",
    title: "New Beginnings",
    subtitle: "Baptism Stories",
    tagline: "Old life gone, new life begun.",
    description:
      "Celebrate stories of people publicly declaring their faith in Jesus through baptism.",
    image: "/images/pages/baptism-community.jpg",
    overlayTint: "linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.22))",
    badge: "LC NOW",
    tags: ["Baptism", "Faith"],
    discussionQuestions: ["What does baptism represent in your walk with Christ?"],
    parts: [
      {
        part: 1,
        title: "Making Faith Public",
        duration: "05:10",
        speaker: "Life.Church Stories",
        description: "Highlights from Baptism Weekend across campuses.",
        image: "/images/pages/baptism-community.jpg",
      },
    ],
  },

  // ---- SWITCH ----
  {
    slug: "switch-identity",
    category: "switch",
    title: "Final Phase: New Creation",
    subtitle: "6th - 12th Grade",
    tagline: "Discover who Jesus says you are.",
    description:
      "Switch messages designed for 6th–12th grade students navigating identity, friendships, pressure, and purpose.",
    image: "/images/media/youth-skate.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(16,16,20,0.68), rgba(148,28,38,0.72))",
    tags: ["Switch", "Students"],
    discussionQuestions: ["Whose voice carries the most weight in how you see yourself?"],
    parts: [
      {
        part: 1,
        title: "Made New in Christ",
        duration: "27:10",
        speaker: "Switch Youth",
        description: "Why your past doesn’t get to define your future.",
        image: "/images/media/youth-skate.jpg",
      },
      {
        part: 2,
        title: "Purpose Over Popularity",
        duration: "24:45",
        speaker: "Switch Youth",
        description: "Living boldly for what matters most.",
        image: "/images/media/worship-stage.jpg",
      },
      {
        part: 3,
        title: "Finding Real Community",
        duration: "19:28",
        speaker: "Switch Youth",
        description: "Building friendships that pull you closer to Jesus.",
        image: "/images/media/community-sunset.jpg",
      },
    ],
  },
  {
    slug: "switch-unstoppable",
    category: "switch",
    title: "Unstoppable",
    subtitle: "Student Night",
    tagline: "Bold faith in every hallway and locker room.",
    description:
      "Student worship highlights and teaching on living with courage at school and home.",
    image: "/images/media/worship-stage.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(12,12,16,0.72), rgba(48,28,118,0.72))",
    tags: ["Switch", "Worship"],
    discussionQuestions: ["What does courage look like in your daily routine?"],
    parts: [
      {
        part: 1,
        title: "Unstoppable Faith",
        duration: "25:18",
        speaker: "Switch Youth",
        description: "When God is for you, nothing can hold you back.",
        image: "/images/media/worship-stage.jpg",
      },
    ],
  },
  {
    slug: "switch-real-talk",
    category: "switch",
    title: "Real Talk",
    subtitle: "Q&A Clips",
    tagline: "Honest conversations about stress, social media, and faith.",
    description:
      "Short, candid discussions answering real questions submitted by Switch students.",
    image: "/images/media/community-sunset.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(14,14,14,0.72), rgba(18,92,102,0.72))",
    tags: ["Switch", "Q&A"],
    discussionQuestions: ["How can we set healthy boundaries with screens and social media?"],
    parts: [
      {
        part: 1,
        title: "Dealing With Anxiety",
        duration: "21:34",
        speaker: "Switch Youth",
        description: "Practical faith steps when worry feels loud.",
        image: "/images/media/community-sunset.jpg",
      },
    ],
  },
  {
    slug: "switch-stand-out",
    category: "switch",
    title: "Stand Out",
    subtitle: "Student Series",
    tagline: "Don’t blend in when you were made to shine.",
    description:
      "Encouragement for middle and high schoolers to lead with kindness and integrity.",
    image: "/images/media/youth-skate.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(20,14,24,0.72), rgba(124,42,16,0.72))",
    tags: ["Switch", "Leadership"],
    discussionQuestions: ["Where can you set an example for your friends this week?"],
    parts: [
      {
        part: 1,
        title: "Different on Purpose",
        duration: "23:12",
        speaker: "Switch Youth",
        description: "Choosing integrity over fitting in.",
        image: "/images/media/youth-skate.jpg",
      },
    ],
  },

  // ---- LOOP ----
  {
    slug: "loop-level-up",
    category: "loop",
    title: "Holy, Holy, Holy",
    subtitle: "4th - 6th Grade",
    tagline: "Discover who God is and who you are in Him.",
    description:
      "High-energy teaching, challenges, and Scripture memory for 4th–6th graders transitioning into middle school.",
    image: "/images/media/kids-laughing.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(255,132,0,0.48), rgba(20,90,220,0.62))",
    badge: "LOOP",
    tags: ["Loop", "Preteen"],
    discussionQuestions: ["What does it mean that God is holy and still loves us deeply?"],
    parts: [
      {
        part: 1,
        title: "Holy, Holy, Holy",
        duration: "14:05",
        speaker: "The Loop Show",
        description: "Learning to worship and honor God in everyday choices.",
        image: "/images/media/kids-laughing.jpg",
      },
    ],
  },
  {
    slug: "loop-real-friends",
    category: "loop",
    title: "True Friends",
    subtitle: "4th - 6th Grade",
    tagline: "How to be a loyal friend who encourages others.",
    description:
      "Fun sketches and Bible truth about choosing wise friendships.",
    image: "/images/media/youth-skate.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(0,174,239,0.52), rgba(120,24,180,0.64))",
    badge: "LOOP",
    tags: ["Loop", "Friendship"],
    discussionQuestions: ["What makes someone a great friend?"],
    parts: [
      {
        part: 1,
        title: "Stick Together",
        duration: "13:18",
        speaker: "The Loop Show",
        description: "Proverbs 17:17 in action.",
        image: "/images/media/youth-skate.jpg",
      },
    ],
  },
  {
    slug: "loop-big-questions",
    category: "loop",
    title: "Big Questions",
    subtitle: "4th - 6th Grade",
    tagline: "Exploring faith questions with confidence.",
    description:
      "Preteens ask bold questions about prayer, the Bible, and trusting Jesus.",
    image: "/images/media/kids-blocks.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(235,52,120,0.52), rgba(255,176,12,0.6))",
    badge: "LOOP",
    tags: ["Loop", "Bible"],
    discussionQuestions: ["How can we know God hears us when we pray?"],
    parts: [
      {
        part: 1,
        title: "Does God Hear Me?",
        duration: "12:48",
        speaker: "The Loop Show",
        description: "Discovering how prayer connects us with our Heavenly Father.",
        image: "/images/media/kids-blocks.jpg",
      },
    ],
  },
  {
    slug: "loop-game-on",
    category: "loop",
    title: "Game On!",
    subtitle: "4th - 6th Grade",
    tagline: "Training our hearts and minds to follow Jesus.",
    description:
      "Just like athletes practice daily, we can build spiritual habits that last.",
    image: "/images/media/kids-crafts.jpg",
    overlayTint:
      "linear-gradient(135deg, rgba(24,168,84,0.52), rgba(0,132,208,0.64))",
    badge: "LOOP",
    tags: ["Loop", "Habits"],
    discussionQuestions: ["What habit helps you stay focused on Jesus this week?"],
    parts: [
      {
        part: 1,
        title: "Training Day",
        duration: "13:30",
        speaker: "The Loop Show",
        description: "Building daily faith muscles.",
        image: "/images/media/kids-crafts.jpg",
      },
    ],
  },

  // ---- KONNECT ----
  {
    slug: "konnect-crew",
    category: "konnect",
    title: "How to Make Decisions",
    subtitle: "1st - 3rd Grade",
    tagline: "Trusting God’s wisdom in every choice.",
    description:
      "Join the Konnect Crew for hilarious adventures, catchy worship songs, and Bible lessons that help 1st–3rd graders make wise choices.",
    image: "/images/media/kids-laughing.jpg",
    overlayTint: "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
    badge: "Konnect",
    tags: ["Konnect", "Kids"],
    discussionQuestions: ["How can we ask God for wisdom before making a choice?"],
    parts: [
      {
        part: 1,
        title: "How to Make Decisions",
        duration: "16:20",
        speaker: "Konnect Crew",
        description: "Learning to stop, pray, and choose God’s best.",
        image: "/images/media/kids-laughing.jpg",
      },
    ],
  },
  {
    slug: "konnect-fruit",
    category: "konnect",
    title: "Choose Joy Every Day",
    subtitle: "1st - 3rd Grade",
    tagline: "Joy comes from knowing Jesus.",
    description:
      "Explore the Fruit of the Spirit with the Konnect Crew.",
    image: "/images/media/kids-crafts.jpg",
    overlayTint: "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
    badge: "Konnect",
    tags: ["Konnect", "Joy"],
    discussionQuestions: ["How can we share joy with someone at school today?"],
    parts: [
      {
        part: 1,
        title: "Fruit of Joy",
        duration: "15:10",
        speaker: "Konnect Crew",
        description: "Joy isn’t just when everything goes our way.",
        image: "/images/media/kids-crafts.jpg",
      },
    ],
  },
  {
    slug: "konnect-songs",
    category: "konnect",
    title: "Sing Along Favorites",
    subtitle: "1st - 3rd Grade",
    tagline: "Worship songs for the whole family.",
    description: "Upbeat praise songs and motions from LifeKids.",
    image: "/images/media/kids-blocks.jpg",
    overlayTint: "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
    badge: "Konnect",
    tags: ["Konnect", "Music"],
    discussionQuestions: ["What is your favorite worship song to sing together?"],
    parts: [
      {
        part: 1,
        title: "Praise Together",
        duration: "11:45",
        speaker: "LifeKids Music",
        description: "Sing and dance along with Konnect worship.",
        image: "/images/media/kids-blocks.jpg",
      },
    ],
  },
  {
    slug: "konnect-kindness",
    category: "konnect",
    title: "Power of Kindness",
    subtitle: "1st - 3rd Grade",
    tagline: "Small acts of kindness make a big difference.",
    description: "See how Jesus showed kindness to everyone He met.",
    image: "/images/media/kids-laughing.jpg",
    overlayTint: "linear-gradient(to top, rgba(8,37,83,0.85), rgba(8,37,83,0.2))",
    badge: "Konnect",
    tags: ["Konnect", "Kindness"],
    discussionQuestions: ["What is one kind thing you can do for a sibling or friend?"],
    parts: [
      {
        part: 1,
        title: "Kindness Counts",
        duration: "14:55",
        speaker: "Konnect Crew",
        description: "Showing God’s love through kind words and actions.",
        image: "/images/media/kids-laughing.jpg",
      },
    ],
  },

  // ---- CROSSTOWN ----
  {
    slug: "ct-god-made-me",
    category: "crosstown",
    title: "Jesus and the Shepherds",
    subtitle: "5 Years - Kindergarten",
    tagline: "God’s good news is for everyone!",
    description:
      "Crosstown brings 5-year-olds and kindergartners fun songs, Bible teaching, and memorable stories about how much Jesus loves them.",
    image: "/images/media/kids-crafts.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
    badge: "CROSSTOWN",
    tags: ["Crosstown", "Kindergarten"],
    discussionQuestions: ["Who did the angels visit first to tell about baby Jesus?"],
    parts: [
      {
        part: 1,
        title: "Jesus and the Shepherds",
        duration: "12:15",
        speaker: "Crosstown Team",
        description: "Celebrating the shepherds’ excitement on the first Christmas night.",
        image: "/images/media/kids-crafts.jpg",
      },
    ],
  },
  {
    slug: "ct-jesus-loves",
    category: "crosstown",
    title: "Jesus Loves Everyone",
    subtitle: "5 Years - Kindergarten",
    tagline: "No one is left out of God’s family.",
    description: "Discover how Jesus welcomed children and taught us to love others.",
    image: "/images/media/kids-laughing.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
    badge: "CROSSTOWN",
    tags: ["Crosstown", "Love"],
    discussionQuestions: ["How can we include someone who feels left out?"],
    parts: [
      {
        part: 1,
        title: "Welcome Everyone",
        duration: "11:30",
        speaker: "Crosstown Team",
        description: "Learning Jesus’ love for every person.",
        image: "/images/media/kids-laughing.jpg",
      },
    ],
  },
  {
    slug: "ct-bible-heroes",
    category: "crosstown",
    title: "Bible Stories & Songs",
    subtitle: "5 Years - Kindergarten",
    tagline: "Stories of courage, trust, and God’s help.",
    description: "Fun interactive Bible lessons for kindergarteners.",
    image: "/images/media/kids-blocks.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
    badge: "CROSSTOWN",
    tags: ["Crosstown", "Bible"],
    discussionQuestions: ["Which Bible hero trusted God even when things seemed scary?"],
    parts: [
      {
        part: 1,
        title: "Daniel and the Lions",
        duration: "12:04",
        speaker: "Crosstown Team",
        description: "God protects and stays with us always.",
        image: "/images/media/kids-blocks.jpg",
      },
    ],
  },
  {
    slug: "ct-pray-anytime",
    category: "crosstown",
    title: "I Can Pray Anytime",
    subtitle: "5 Years - Kindergarten",
    tagline: "Talking to God is easy and fun.",
    description: "Kids learn they can talk to God morning, noon, and night.",
    image: "/images/media/kids-crafts.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(8,96,158,0.82), rgba(12,174,232,0.18))",
    badge: "CROSSTOWN",
    tags: ["Crosstown", "Prayer"],
    discussionQuestions: ["What can we thank God for today?"],
    parts: [
      {
        part: 1,
        title: "God Always Listens",
        duration: "10:50",
        speaker: "Crosstown Team",
        description: "Simple prayer habits for kindergarteners.",
        image: "/images/media/kids-crafts.jpg",
      },
    ],
  },

  // ---- EARLY CHILDHOOD ----
  {
    slug: "ec-creation",
    category: "early-childhood",
    title: "The First Christmas Gift: Always With Us",
    subtitle: "Birth - 4 Years",
    tagline: "Jesus is God’s best gift to us!",
    description:
      "Introduce your littlest ones to the wonder of God’s Word through gentle animated stories, sing-along songs, and simple truths.",
    image: "/images/hero-christmas.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(84,22,28,0.78), rgba(255,214,68,0.2))",
    tags: ["Early Childhood", "Christmas"],
    discussionQuestions: ["Who gave us the best gift ever? Jesus!"],
    parts: [
      {
        part: 1,
        title: "The First Christmas Gift: Always With Us",
        duration: "08:42",
        speaker: "Bible Adventure",
        description: "A joyful animated story celebrating baby Jesus.",
        image: "/images/hero-christmas.jpg",
      },
    ],
  },
  {
    slug: "ec-david",
    category: "early-childhood",
    title: "David & the Giant",
    subtitle: "Birth - 4 Years",
    tagline: "God helps me be brave!",
    description: "Animated Bible adventure teaching toddlers that God is always with them.",
    image: "/images/media/kids-crafts.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(24,78,62,0.78), rgba(255,214,68,0.22))",
    tags: ["Early Childhood", "Bible Adventure"],
    discussionQuestions: ["Who helped David be brave? God!"],
    parts: [
      {
        part: 1,
        title: "God Helps Me Be Brave",
        duration: "07:55",
        speaker: "Bible Adventure",
        description: "David trusts God in a big moment.",
        image: "/images/media/kids-crafts.jpg",
      },
    ],
  },
  {
    slug: "ec-noah",
    category: "early-childhood",
    title: "Noah’s Big Boat",
    subtitle: "Birth - 4 Years",
    tagline: "God keeps His promises!",
    description: "Sing along and learn how God cared for Noah and all the animals.",
    image: "/images/media/kids-laughing.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(42,58,92,0.78), rgba(255,214,68,0.22))",
    tags: ["Early Childhood", "Promises"],
    discussionQuestions: ["What reminds us of God’s promise in the sky? A rainbow!"],
    parts: [
      {
        part: 1,
        title: "Rainbow Promise",
        duration: "08:15",
        speaker: "Bible Adventure",
        description: "Noah obeys God and sees a colorful promise.",
        image: "/images/media/kids-laughing.jpg",
      },
    ],
  },
  {
    slug: "ec-christmas",
    category: "early-childhood",
    title: "God Made the World",
    subtitle: "Birth - 4 Years",
    tagline: "God made everything—and He made you!",
    description: "Bright, joyful animation celebrating God’s creation.",
    image: "/images/media/kids-blocks.jpg",
    overlayTint:
      "linear-gradient(to top, rgba(34,48,68,0.78), rgba(255,214,68,0.22))",
    tags: ["Early Childhood", "Creation"],
    discussionQuestions: ["What is your favorite animal that God made?"],
    parts: [
      {
        part: 1,
        title: "Creation Song & Story",
        duration: "07:30",
        speaker: "Bible Adventure",
        description: "Thanking God for the stars, oceans, and each other.",
        image: "/images/media/kids-blocks.jpg",
      },
    ],
  },
];

export function getSeriesBySlug(slug: string): MediaSeriesEntry {
  return (
    MEDIA_SERIES_CATALOG.find((s) => s.slug === slug) ?? MEDIA_SERIES_CATALOG[0]
  );
}

export function getSeriesByCategory(
  category: MediaSeriesEntry["category"]
): MediaSeriesEntry[] {
  return MEDIA_SERIES_CATALOG.filter((s) => s.category === category);
}

export const PODCAST_TOPICS = [
  "Habits & Goals",
  "Decision-Making",
  "Leading Yourself",
  "Communication",
  "Team Culture",
  "Productivity",
] as const;

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    number: 202,
    slug: "invisible-ceilings",
    title: "CGLP: Invisible Ceilings — 3 Hidden Limits Killing Your Leadership",
    topic: "Leading Yourself",
    duration: "38:14",
    date: "Dec 2026",
    summary:
      "You don’t grow to the level of your intentions—you grow to the limits of what you refuse to confront. Discover three hidden leadership ceilings and how to break through them.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 201,
    slug: "lp-habits",
    title: "How to Build High-Trust Teams That Move Fast",
    topic: "Team Culture",
    duration: "34:40",
    date: "Nov 2026",
    summary:
      "Trust multiplies speed and reduces friction. Learn practical weekly rhythms for building transparent, accountable teams.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 200,
    slug: "lp-clarity",
    title: "Leading Through Uncertainty With Calm Clarity",
    topic: "Decision-Making",
    duration: "41:08",
    date: "Nov 2026",
    summary:
      "How strong leaders make decisive calls when all the facts aren’t available yet.",
    image: "/images/media/series-light.jpg",
  },
  {
    number: 199,
    slug: "lp-focus",
    title: "The Discipline of Focus: Saying No to Good Opportunities",
    topic: "Productivity",
    duration: "31:52",
    date: "Oct 2026",
    summary:
      "Why elite teams protect their calendar for the top 20% that drives 80% of results.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 198,
    slug: "lp-culture",
    title: "Creating Healthy Culture Before You Scale",
    topic: "Team Culture",
    duration: "36:25",
    date: "Oct 2026",
    summary:
      "Culture happens by design or by default. Practical values that scale with your organization.",
    image: "/images/media/community-coffee.jpg",
  },
  {
    number: 197,
    slug: "lp-communication",
    title: "Communicating Vision So People Actually Remember It",
    topic: "Communication",
    duration: "33:19",
    date: "Sep 2026",
    summary:
      "Simple, sticky frameworks for aligning your organization around one clear mission.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 196,
    slug: "lp-habits-stack",
    title: "Small Habits That Compound Into Extraordinary Leadership",
    topic: "Habits & Goals",
    duration: "29:47",
    date: "Sep 2026",
    summary:
      "Consistency beats intensity. Build daily leadership habits that stick all year.",
    image: "/images/media/series-sunrise.jpg",
  },
  {
    number: 195,
    slug: "lp-hard-conversations",
    title: "Mastering Difficult Feedback Conversations With Care",
    topic: "Communication",
    duration: "35:03",
    date: "Aug 2026",
    summary:
      "To be unclear is to be unkind. How to speak truth clearly while showing deep care.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 194,
    slug: "lp-self-awareness",
    title: "Increasing Self-Awareness Before It Costs You Influence",
    topic: "Leading Yourself",
    duration: "37:12",
    date: "Aug 2026",
    summary:
      "Invite honest feedback and recognize blind spots early.",
    image: "/images/media/series-ocean.jpg",
  },
  {
    number: 193,
    slug: "lp-delegation",
    title: "Stop Bottlenecking Your Team: How to Delegate Authority",
    topic: "Productivity",
    duration: "32:44",
    date: "Jul 2026",
    summary:
      "Empowering leaders around you instead of holding every decision.",
    image: "/images/media/community-sunset.jpg",
  },
  {
    number: 192,
    slug: "lp-decisions",
    title: "5 Questions to Ask Before Every Major Decision",
    topic: "Decision-Making",
    duration: "34:18",
    date: "Jul 2026",
    summary:
      "A battle-tested decision filter for leaders navigating high-stakes choices.",
    image: "/images/media/podcast-mic.jpg",
  },
  {
    number: 191,
    slug: "lp-goals",
    title: "Setting Goals That Stretch Your Faith and Your Team",
    topic: "Habits & Goals",
    duration: "30:55",
    date: "Jun 2026",
    summary:
      "Align measurable milestones with your long-term mission.",
    image: "/images/media/series-light.jpg",
  },
];
