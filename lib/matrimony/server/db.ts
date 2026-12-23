import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

function connect() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  if (!DB_HOST || !DB_USER || !DB_NAME) {
    throw new Error("The matrimony database is not set up. Add DB_HOST, DB_USER, DB_PASSWORD and DB_NAME.");
  }
  const local = ["localhost", "127.0.0.1", "::1"].includes(DB_HOST);
  const pool = mysql.createPool({
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    // Shared hosting allows few connections, so the pool is small. Opening one is slow,
    // so spare ones stay open for a minute. (mysql2 only closes them if maxIdle is below the limit.)
    connectionLimit: 5,
    maxIdle: 4,
    idleTimeout: 60_000,
    enableKeepAlive: true,
    connectTimeout: 10_000,
    // An object sent in place of an id is treated as plain text, never as part of the query.
    stringifyObjects: true,
    // Encrypts the traffic. Hosting servers rarely have a certificate that can be checked.
    ...(!local && { ssl: { rejectUnauthorized: false } }),
  });
  // Some servers silently shorten long text or accept bad dates. Ask for an error instead.
  pool.pool.on("connection", (connection) => {
    connection.query("SET SESSION sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'", () => {});
  });
  return drizzle(pool);
}

type Database = ReturnType<typeof connect>;
export type Transaction = Parameters<Parameters<Database["transaction"]>[0]>[0];

// Kept on globalThis so that saving a file during development does not open new connections.
const shared = globalThis as { matrimonyDb?: Database };

/** Connects on first use, so building the site never needs the database. */
export const db = () => (shared.matrimonyDb ??= connect());
