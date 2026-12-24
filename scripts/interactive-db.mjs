import { existsSync, readFileSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import path from "node:path";
import mysql from "mysql2/promise";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function connect() {
  loadEnvLocal();
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  if (!DB_HOST || !DB_USER || !DB_NAME) {
    throw new Error("Missing DB_HOST, DB_USER, or DB_NAME in .env.local");
  }
  const local = ["localhost", "127.0.0.1", "::1"].includes(DB_HOST);
  return mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    multipleStatements: true,
    ...(!local && { ssl: { rejectUnauthorized: false } }),
  });
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS interactive_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NULL,
  dob DATE NULL,
  age_group ENUM('kids', 'youth') NOT NULL DEFAULT 'youth',
  parish VARCHAR(255) NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_sessions (
  id VARCHAR(128) PRIMARY KEY,
  user_id INT NOT NULL,
  kind ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES interactive_users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_hero_slides (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT NULL,
  image_url VARCHAR(500) NOT NULL,
  cta_label VARCHAR(100) NULL,
  cta_href VARCHAR(255) NULL,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT NULL,
  description TEXT NULL,
  location_name VARCHAR(255) NULL,
  event_date_text VARCHAR(255) NULL,
  price_text VARCHAR(100) DEFAULT 'Free',
  is_free BOOLEAN NOT NULL DEFAULT TRUE,
  cover_image VARCHAR(500) NULL,
  host_name VARCHAR(255) NULL,
  host_title VARCHAR(255) NULL,
  what_to_expect JSON NULL,
  registration_notes TEXT NULL,
  max_participants INT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_activity_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  activity_id INT NOT NULL,
  user_id INT NULL,
  registration_number VARCHAR(64) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NULL,
  parish VARCHAR(255) NULL,
  attendees_count INT NOT NULL DEFAULT 1,
  participant_names JSON NULL,
  notes TEXT NULL,
  status ENUM('confirmed', 'cancelled') NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (activity_id) REFERENCES interactive_activities(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES interactive_users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_challenges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  cover_image VARCHAR(500) NULL,
  type ENUM('quiz', 'location', 'pedometer', 'photo') NOT NULL DEFAULT 'quiz',
  age_group ENUM('kids', 'youth', 'all') NOT NULL DEFAULT 'all',
  points INT NOT NULL DEFAULT 20,
  points_per_question INT NOT NULL DEFAULT 5,
  target_steps INT DEFAULT 500,
  location_name VARCHAR(255) NULL,
  latitude DECIMAL(10, 7) NULL,
  longitude DECIMAL(10, 7) NULL,
  radius_meters INT DEFAULT 150,
  require_photo BOOLEAN NOT NULL DEFAULT FALSE,
  photo_instruction TEXT NULL,
  verification_prompt TEXT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_challenge_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  challenge_id INT NOT NULL,
  question TEXT NOT NULL,
  order_index INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (challenge_id) REFERENCES interactive_challenges(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_challenge_options (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question_id INT NOT NULL,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  order_index INT NOT NULL DEFAULT 0,
  FOREIGN KEY (question_id) REFERENCES interactive_challenge_questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS interactive_challenge_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  challenge_id INT NOT NULL,
  status ENUM('in_progress', 'completed') NOT NULL DEFAULT 'in_progress',
  current_step INT NOT NULL DEFAULT 0,
  points_earned INT NOT NULL DEFAULT 0,
  quiz_answers JSON NULL,
  photo_data_url TEXT NULL,
  last_attempt_at TIMESTAMP NULL,
  last_feedback TEXT NULL,
  completed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_challenge (user_id, challenge_id),
  FOREIGN KEY (user_id) REFERENCES interactive_users(id) ON DELETE CASCADE,
  FOREIGN KEY (challenge_id) REFERENCES interactive_challenges(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;

async function runSeed(conn) {
  const [slideCount] = await conn.query("SELECT COUNT(*) AS c FROM interactive_hero_slides");
  if (Number(slideCount[0].c) === 0) {
    await conn.query(
      `INSERT INTO interactive_hero_slides (title, subtitle, image_url, cta_label, cta_href, display_order, is_active) VALUES ?`,
      [
        [
          [
            "Gather, Learn & Serve Together",
            "Join parish field trips, retreats, pilgrimages, and faith-filled challenges designed for Kids and Youth across our Church.",
            "/images/jacobite/gallery-3.jpg",
            "Browse Activities",
            "#activities",
            1,
            true,
          ],
          [
            "Faith Challenges for Kids & Youth",
            "Test your Scripture knowledge, visit historic churches, walk pilgrimage steps, and complete parish photo missions to earn points.",
            "/images/jacobite/gallery-6.jpg",
            "Explore Challenges",
            "#challenges",
            2,
            true,
          ],
          [
            "Rooted in Heritage. Active Today.",
            "Experience the living tradition of the Jacobite Syriac Orthodox Church through real-world fellowship and community missions.",
            "/images/jacobite/gallery-2.jpg",
            "Create Account",
            "/interactive/register",
            3,
            true,
          ],
        ],
      ]
    );
    console.log("Seeded 3 interactive hero slides.");
  }

  const [actCount] = await conn.query("SELECT COUNT(*) AS c FROM interactive_activities");
  if (Number(actCount[0].c) === 0) {
    await conn.query(
      `INSERT INTO interactive_activities
        (title, subtitle, description, location_name, event_date_text, price_text, is_free, cover_image, host_name, host_title, what_to_expect, registration_notes, max_participants, is_active)
       VALUES ?`,
      [
        [
          [
            "Parumala Pilgrimage & Heritage Walk",
            "A guided spiritual day trip to the tomb of St. Gregorios of Parumala.",
            "Join families, youth, and Sunday School members for a peaceful pilgrimage walk, Holy Qurbana, and guided historical talk covering the life and witness of Parumala Thirumeni.",
            "St. Peter's & St. Paul's Church, Parumala",
            "Saturday, 18 January · 7:00 AM",
            "Free",
            true,
            "/images/jacobite/gallery-1.jpg",
            "Fr. Thomas Mathews",
            "Pilgrimage Coordinator",
            JSON.stringify([
              "Morning prayer & Holy Qurbana",
              "Guided tour of the heritage chapel",
              "Fellowship lunch & reflection circle",
            ]),
            "Wear comfortable modest footwear and bring water.",
            120,
            true,
          ],
          [
            "Puthencruz Youth Leadership Retreat",
            "Two days of Scripture, worship, Syriac chants, and team workshops.",
            "Hosted at the Patriarchal Centre in Puthencruz, this retreat equips young faithful to serve actively in parish ministries, choirs, and community outreach.",
            "Patriarch Ignatius Zakka I Iwas Centre, Puthencruz",
            "24–25 January · 9:00 AM",
            "₹250 per participant",
            false,
            "/images/jacobite/gallery-11.jpg",
            "Youth Association Central Committee",
            "Puthencruz Headquarters",
            JSON.stringify([
              "Interactive Bible study sessions",
              "Syriac hymn practice & evening prayer",
              "Leadership & community service planning",
            ]),
            "Open to all parish members ages 13 and above.",
            80,
            true,
          ],
          [
            "Sunday School Heritage & Museum Day",
            "An engaging field trip exploring Malankara Church history and manuscripts.",
            "Designed for children, parents, and teachers, this hands-on field trip visits historic parishes and showcases traditional Syriac vestments, manuscripts, and liturgical music.",
            "Kothamangalam & Mulamthuruthy",
            "Saturday, 1 February · 8:30 AM",
            "Free",
            true,
            "/images/jacobite/gallery-8.jpg",
            "MJSSA Central Office",
            "Sunday School Association",
            JSON.stringify([
              "Storytelling walk through historic church grounds",
              "Interactive Syriac alphabet workshop",
              "Group lunch and fellowship quiz",
            ]),
            "Children under 12 should attend with a parent or teacher.",
            100,
            true,
          ],
        ],
      ]
    );
    console.log("Seeded 3 interactive church activities.");
  }

  const [chCount] = await conn.query("SELECT COUNT(*) AS c FROM interactive_challenges");
  if (Number(chCount[0].c) === 0) {
    // 1. Kids Quiz
    const [q1] = await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, points_per_question, is_active)
       VALUES (?, ?, ?, 'quiz', 'kids', 20, 5, TRUE)`,
      [
        "Bible Heroes & Apostles Quiz",
        "A fun Scripture quiz for kids covering St. Thomas, St. Peter, and stories from the Gospel.",
        "/images/jacobite/gallery-4.jpg",
      ]
    );
    const quiz1Questions = [
      {
        q: "Which Apostle is traditionally honored for bringing the Christian faith to India in AD 52?",
        opts: [
          ["St. Thomas", true],
          ["St. Luke", false],
          ["St. Paul", false],
          ["St. Philip", false],
        ],
      },
      {
        q: "In which ancient city were followers of Jesus first called Christians?",
        opts: [
          ["Jerusalem", false],
          ["Antioch", true],
          ["Bethlehem", false],
          ["Nazareth", false],
        ],
      },
      {
        q: "What is the name of the official Syriac Bible used in our Church?",
        opts: [
          ["Peshitta", true],
          ["Vulgate", false],
          ["Septuagint", false],
          ["Scroll of Eli", false],
        ],
      },
      {
        q: "Who is affectionately known as 'Parumala Thirumeni'?",
        opts: [
          ["St. Ephrem", false],
          ["St. Gregorios of Parumala", true],
          ["St. James", false],
          ["St. Ignatius", false],
        ],
      },
    ];
    for (let i = 0; i < quiz1Questions.length; i++) {
      const [qr] = await conn.query(
        `INSERT INTO interactive_challenge_questions (challenge_id, question, order_index) VALUES (?, ?, ?)`,
        [q1.insertId, quiz1Questions[i].q, i]
      );
      for (let j = 0; j < quiz1Questions[i].opts.length; j++) {
        await conn.query(
          `INSERT INTO interactive_challenge_options (question_id, option_text, is_correct, order_index) VALUES (?, ?, ?, ?)`,
          [qr.insertId, quiz1Questions[i].opts[j][0], quiz1Questions[i].opts[j][1], j]
        );
      }
    }

    // 2. Youth Quiz
    const [q2] = await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, points_per_question, is_active)
       VALUES (?, ?, ?, 'quiz', 'youth', 30, 10, TRUE)`,
      [
        "Antioch & Malankara Heritage Quiz",
        "Test your knowledge of the 1876 Mulamthuruthy Synod, West Syriac liturgy, and Ecumenical Councils.",
        "/images/jacobite/gallery-2.jpg",
      ]
    );
    const quiz2Questions = [
      {
        q: "Which Patriarch presided over the historic 1876 Mulamthuruthy Synod?",
        opts: [
          ["Patriarch Ignatius Peter IV", true],
          ["Patriarch Ignatius Ya'qub III", false],
          ["Patriarch Ignatius Zakka I", false],
          ["Patriarch Ignatius Ephrem II", false],
        ],
      },
      {
        q: "How many dioceses were established in Malankara at the 1876 Synod?",
        opts: [
          ["Five", false],
          ["Seven", true],
          ["Nine", false],
          ["Twelve", false],
        ],
      },
      {
        q: "Which ancient liturgy is primarily celebrated as our Holy Qurbana?",
        opts: [
          ["Liturgy of St. James", true],
          ["Roman Rite", false],
          ["Byzantine Rite", false],
          ["Celtic Rite", false],
        ],
      },
    ];
    for (let i = 0; i < quiz2Questions.length; i++) {
      const [qr] = await conn.query(
        `INSERT INTO interactive_challenge_questions (challenge_id, question, order_index) VALUES (?, ?, ?)`,
        [q2.insertId, quiz2Questions[i].q, i]
      );
      for (let j = 0; j < quiz2Questions[i].opts.length; j++) {
        await conn.query(
          `INSERT INTO interactive_challenge_options (question_id, option_text, is_correct, order_index) VALUES (?, ?, ?, ?)`,
          [qr.insertId, quiz2Questions[i].opts[j][0], quiz2Questions[i].opts[j][1], j]
        );
      }
    }

    // 3. Location Challenge (Youth)
    await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, location_name, latitude, longitude, radius_meters, require_photo, photo_instruction, is_active)
       VALUES (?, ?, ?, 'location', 'youth', 40, ?, ?, ?, 250, TRUE, ?, TRUE)`,
      [
        "Visit Patriarchal Centre, Puthencruz",
        "Check in at the Patriarchal Centre in Puthencruz and share a photo of the campus cross or main chapel entrance.",
        "/images/jacobite/gallery-5.jpg",
        "Patriarch Ignatius Zakka I Iwas Centre, Puthencruz",
        9.9854,
        76.4302,
        "Take a clear photo of the chapel entrance or cross at Puthencruz.",
      ]
    );

    // 4. Step Counter Challenge (Kids)
    await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, target_steps, is_active)
       VALUES (?, ?, ?, 'pedometer', 'kids', 25, 1000, TRUE)`,
      [
        "Sunday Family Walk — 1,000 Steps",
        "Walk 1,000 joyful steps with your family after Sunday Qurbana or in your neighborhood and log your progress.",
        "/images/jacobite/gallery-7.jpg",
      ]
    );

    // 5. Step Counter Challenge (Youth)
    await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, target_steps, is_active)
       VALUES (?, ?, ?, 'pedometer', 'youth', 35, 3000, TRUE)`,
      [
        "Pilgrimage Steps — 3,000 Steps",
        "Honor the tradition of faithful pilgrimage by completing 3,000 mindful steps this week.",
        "/images/jacobite/gallery-9.jpg",
      ]
    );

    // 6. Photo Upload Challenge (Kids)
    await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, require_photo, photo_instruction, verification_prompt, is_active)
       VALUES (?, ?, ?, 'photo', 'kids', 20, TRUE, ?, ?, TRUE)`,
      [
        "Capture a Cross or Prayer Corner",
        "Take a photo of your home prayer corner, a cross, or an open Bible and upload it to complete the mission.",
        "/images/jacobite/gallery-12.jpg",
        "Upload a clear photo showing a cross, prayer corner, candle, or Bible.",
        "A Christian cross, home prayer corner, lit candle, Bible, or church interior.",
      ]
    );

    // 7. Photo Upload Challenge (Youth)
    await conn.query(
      `INSERT INTO interactive_challenges (title, description, cover_image, type, age_group, points, require_photo, photo_instruction, verification_prompt, is_active)
       VALUES (?, ?, ?, 'photo', 'youth', 30, TRUE, ?, ?, TRUE)`,
      [
        "Acts of Kindness & Service Photo",
        "Share a moment of serving others, cleaning your parish grounds, or reading Scripture with friends.",
        "/images/jacobite/gallery-10.jpg",
        "Upload a clear photo showing community service, teamwork, parish care, or Bible study.",
        "People volunteering, reading together, helping others, studying a book/Bible, or caring for a church or garden.",
      ]
    );

    console.log("Seeded 7 interactive challenges (Kids & Youth across Quiz, Location, Step Counter, Photo).");
  }
}

async function main() {
  const cmd = process.argv[2] || "setup";
  const conn = await connect();
  try {
    if (cmd === "setup") {
      await conn.query(SCHEMA_SQL);
      console.log("Interactive tables created / verified cleanly (matrimony tables untouched).");
    } else if (cmd === "seed") {
      await conn.query(SCHEMA_SQL);
      await runSeed(conn);
    } else if (cmd === "admin") {
      const email = process.argv[3];
      const password = process.argv[4];
      const name = process.argv[5] || "Interactive Admin";
      if (!email || !password) {
        console.error("Usage: npm run interactive:admin -- <email> <password> [name]");
        process.exit(1);
      }
      await conn.query(SCHEMA_SQL);
      const pwHash = hashPassword(password);
      await conn.query(
        `INSERT INTO interactive_users (name, email, password_hash, age_group, role, is_active)
         VALUES (?, ?, ?, 'youth', 'admin', TRUE)
         ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin', is_active = TRUE`,
        [name, email.toLowerCase(), pwHash]
      );
      console.log(`Interactive admin account ready for ${email.toLowerCase()}.`);
    } else {
      console.error(`Unknown command: ${cmd}. Use setup | seed | admin`);
      process.exit(1);
    }
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error("Interactive DB script error:", err.message);
  process.exit(1);
});
