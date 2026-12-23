// Database tasks for the matrimony pages:
//   npm run db:setup    create or update the tables
//   npm run db:admin    add an admin, or give one a new password
//   npm run db:test-account          add a test login with sample members to match with
//   npm run db:remove-test-account   remove them and everything they did
import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import readline from "node:readline";
import { Writable } from "node:stream";
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import mysql from "mysql2/promise";
import { hashPassword } from "../lib/matrimony/server/password.ts";
import { CHAT, SAMPLE_MEMBERS, SHORTLISTED, TEST_ACCOUNT, TEST_PARENT, WAITING_REQUEST } from "./sample-members.mjs";

try {
  process.loadEnvFile(".env.local");
} catch {
  // The settings can also come from the environment itself.
}

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
const LOCAL = ["localhost", "127.0.0.1", "::1"].includes(DB_HOST ?? "");
const PLACE = LOCAL ? "this computer" : "the online server";
if (!DB_HOST || !DB_USER || !DB_NAME) {
  console.error("Add DB_HOST, DB_USER, DB_PASSWORD and DB_NAME to .env.local first.");
  process.exit(1);
}

async function connect(database) {
  const connection = await mysql.createConnection({
    host: DB_HOST, port: Number(DB_PORT) || 3306, user: DB_USER, password: DB_PASSWORD, database, connectTimeout: 15_000, timezone: "Z",
    ...(!LOCAL && { ssl: { rejectUnauthorized: false } }),
  });
  // Every server then refuses the same mistakes.
  await connection.query("SET SESSION sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'");
  return connection;
}

function ask(question, { hidden = false } = {}) {
  const output = new Writable({
    write(chunk, encoding, done) {
      if (!output.muted) process.stdout.write(chunk, encoding);
      done();
    },
  });
  const prompt = readline.createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
  return new Promise((resolve) => {
    prompt.question(question, (answer) => {
      prompt.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer.trim());
    });
    output.muted = hidden;
  });
}

async function setup() {
  if (LOCAL) {
    const server = await connect();
    await server.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME.replaceAll("`", "")}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await server.end();
  }
  const connection = await connect(DB_NAME);
  await connection.query("SET SESSION default_storage_engine = InnoDB");
  await migrate(drizzle(connection), { migrationsFolder: "./drizzle", migrationsTable: "matrimony_migrations" });
  const [tables] = await connection.query("SELECT table_name AS name FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name LIKE 'matrimony%' AND table_name <> 'matrimony_migrations'");
  await connection.end();
  console.log(`Ready: ${tables.length} matrimony tables in ${DB_NAME} on ${PLACE}.`);
}

async function admin() {
  const connection = await connect(DB_NAME);
  const email = (await ask("Admin email: ")).toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("That is not an email address.");
  const [[existing]] = await connection.query("SELECT id, role FROM matrimony_users WHERE email = ?", [email]);
  if (existing && existing.role !== "admin") throw new Error("A member already uses that email. Choose a different one for the admin.");
  const name = existing ? "" : await ask("Admin name: ");
  const password = await ask("Password, at least 10 characters (it stays hidden): ", { hidden: true });
  if (password.length < 10) throw new Error("The password is too short.");
  if (password !== (await ask("Repeat the password: ", { hidden: true }))) throw new Error("The passwords do not match.");
  const hash = await hashPassword(password);
  if (existing) {
    await connection.query("UPDATE matrimony_users SET password_hash = ?, failed_logins = 0, locked_until = NULL WHERE id = ?", [hash, existing.id]);
    await connection.query("DELETE FROM matrimony_sessions WHERE user_id = ?", [existing.id]);
  } else {
    await connection.query("INSERT INTO matrimony_users (role, name, email, password_hash, created_at) VALUES ('admin', ?, ?, ?, UTC_TIMESTAMP())", [name || "Admin", email, hash]);
  }
  await connection.end();
  console.log(existing ? "Password changed." : "Admin added. Log in at /admin/login.");
}

/* ---------- Test account ---------- */

const LOGIN_FILE = ".data/test-account.txt";
const emailOf = (person) => `${person.first}@sample.test`.toLowerCase();

async function addPerson(connection, m, passwordHash) {
  const joined = new Date(Date.now() - m.daysAgo * 864e5);
  const name = `${m.first} ${m.last}`;
  const [user] = await connection.query("INSERT INTO matrimony_users SET ?", { role: "individual", name, email: emailOf(m), password_hash: passwordHash, created_at: joined });
  const [{ insertId: id }] = await connection.query("INSERT INTO matrimony_profiles SET ?", {
    public_id: m.id, user_id: user.insertId, started_by: m.startedBy, first_name: m.first, last_name: m.last, gender: m.gender, dob: m.dob, height_cm: m.height,
    denomination: m.denomination, church: m.church, city: m.city, state: m.state, mother_tongue: m.motherTongue, education: m.education, profession: m.profession,
    employer: m.employer, about: m.about, family: m.family, interests: m.interests, details_at: joined, personality_type: m.type, compatibility_points: m.points,
    verification: m.verification, reviewed_at: m.verification === "verified" ? joined : null, created_at: joined,
  });
  await connection.query("INSERT INTO matrimony_memberships SET ?", { profile_id: id, plan: "12m", amount: 0, provider: "sample", paid_by_name: name, paid_at: joined, starts_at: joined, ends_at: new Date(joined.getTime() + 365 * 864e5) });
  return id;
}

async function addParent(connection, profileId, passwordHash) {
  const now = new Date();
  const { name, relation, email } = TEST_PARENT;
  const [user] = await connection.query("INSERT INTO matrimony_users SET ?", { role: "parent", name, email, password_hash: passwordHash, created_at: now });
  await connection.query("INSERT INTO matrimony_parents SET ?", { profile_id: profileId, user_id: user.insertId, name, relation, email, created_at: now });
}

/** Everyone with a .test address, the parents they added, and all that belongs to them. */
async function removePeople(connection) {
  const [profiles] = await connection.query(`
    SELECT DISTINCT p.id, p.user_id FROM matrimony_profiles p LEFT JOIN matrimony_users u ON u.id = p.user_id LEFT JOIN matrimony_parents r ON r.profile_id = p.id
    WHERE u.email LIKE '%@sample.test' OR (p.started_by = 'parent' AND r.email LIKE '%@sample.test')`);
  const ids = [0, ...profiles.map((p) => p.id)];
  const [users] = await connection.query("SELECT id FROM matrimony_users WHERE role <> 'admin' AND (email LIKE '%@sample.test' OR id IN (?) OR id IN (SELECT user_id FROM matrimony_parents WHERE profile_id IN (?)))", [[0, ...profiles.map((p) => p.user_id ?? 0)], ids]);
  const [photos] = await connection.query("SELECT file, thumb FROM matrimony_photos WHERE profile_id IN (?)", [ids]);
  await connection.query("DELETE FROM matrimony_profiles WHERE id IN (?)", [ids]);
  await connection.query("DELETE FROM matrimony_users WHERE id IN (?)", [[0, ...users.map((u) => u.id)]]);
  return { people: profiles.length, files: photos.flatMap((p) => [p.file, p.thumb]) };
}

async function removeFiles(files) {
  const { MATRIMONY_UPLOAD_URL: url, MATRIMONY_UPLOAD_KEY: key } = process.env;
  for (const file of files) {
    if (!url) await unlink(`.data/photos/${file}`).catch(() => {});
    else if (key) {
      const body = new FormData();
      body.append("remove", file);
      await fetch(url, { method: "POST", body, headers: { "X-Upload-Key": key } }).catch(() => {});
    }
  }
}

async function testAccount() {
  const connection = await connect(DB_NAME);
  const password = randomBytes(9).toString("base64url");
  const hash = await hashPassword(password);
  await connection.beginTransaction();
  const { files } = await removePeople(connection);

  const id = { Test: await addPerson(connection, TEST_ACCOUNT, hash) };
  await addParent(connection, id.Test, hash);
  for (const m of SAMPLE_MEMBERS) id[m.first] = await addPerson(connection, m, hash);
  for (const [test, options] of Object.entries(TEST_ACCOUNT.answers)) {
    await connection.query("INSERT INTO matrimony_answers (profile_id, test, question_id, option_id) VALUES ?", [options.map((option, i) => [id.Test, test, i + 1, option])]);
  }
  await connection.query("INSERT INTO matrimony_dealbreakers (profile_id, question_id, option_id) VALUES ?", [TEST_ACCOUNT.dealbreakers.map((d) => [id.Test, ...d])]);

  const minutesAgo = (n) => new Date(Date.now() - n * 60_000);
  const addRequest = async (from, note, created, answered) =>
    (await connection.query("INSERT INTO matrimony_requests SET ?", {
      sender_id: id[from], receiver_id: id.Test, low_id: Math.min(id[from], id.Test), high_id: Math.max(id[from], id.Test), note,
      status: answered ? "accepted" : "pending", created_at: created, answered_at: answered ?? null,
    }))[0].insertId;
  await addRequest(WAITING_REQUEST.from, WAITING_REQUEST.note, minutesAgo(55));
  const chat = await addRequest(CHAT.with, CHAT.note, minutesAgo(180), minutesAgo(120));
  for (const [i, [from, body]] of CHAT.messages.entries()) {
    const last = i === CHAT.messages.length - 1;
    await connection.query("INSERT INTO matrimony_messages SET ?", { request_id: chat, sender_id: id[from], body, created_at: minutesAgo(90 - i * 20), read_at: last ? null : minutesAgo(85 - i * 20) });
  }
  await connection.query("INSERT INTO matrimony_shortlists SET ?", { profile_id: id.Test, target_id: id[SHORTLISTED], side: "individual", created_at: minutesAgo(30) });
  await connection.commit();
  await connection.end();
  await removeFiles(files);

  await mkdir(".data", { recursive: true });
  await writeFile(LOGIN_FILE, `Test login for the matrimony pages
==================================

Log in at    /matrimony/login   (on your computer: http://localhost:3000/matrimony/login)
Email        ${emailOf(TEST_ACCOUNT)}
Password     ${password}

Both quizzes are finished, so you land on the matches. One request is waiting
for an answer and one chat is open. Rohan Sample is not in the matches, because
Rohan gave an answer that is a deal-breaker for the test account.

To see the other side, log in with the same password as
  ${TEST_PARENT.email}  the parent of the test account
  ${CHAT.with.toLowerCase()}@sample.test    the other person in the chat
  ${WAITING_REQUEST.from.toLowerCase()}@sample.test  the person who sent the request

These people are in the database ${DB_NAME} on ${PLACE}.
Start again with a new password:       npm run db:test-account
Remove them all before you open:       npm run db:remove-test-account
`);
  console.log(`Ready: a test login and ${SAMPLE_MEMBERS.length} sample members in ${DB_NAME} on ${PLACE}.\nThe email and password are in ${LOGIN_FILE}.`);
}

async function removeTestAccount() {
  const connection = await connect(DB_NAME);
  await connection.beginTransaction();
  const { people, files } = await removePeople(connection);
  await connection.commit();
  await connection.end();
  await removeFiles(files);
  await unlink(LOGIN_FILE).catch(() => {});
  console.log(people ? `Removed ${people} test people from ${DB_NAME} on ${PLACE}.` : "There were no test people to remove.");
}

const task = { setup, admin, "test-account": testAccount, "remove-test-account": removeTestAccount }[process.argv[2]];
if (!task) {
  console.error("Use: setup, admin, test-account or remove-test-account");
  process.exit(1);
}
try {
  await task();
  process.stdin.destroy(); // otherwise the command can keep waiting for more typing
} catch (error) {
  console.error(error.sqlMessage ?? error.cause?.sqlMessage ?? error.message);
  process.exit(1);
}
