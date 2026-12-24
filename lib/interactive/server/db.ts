import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

function connect() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  if (!DB_HOST || !DB_USER || !DB_NAME) {
    throw new Error(
      "The database is not configured. Add DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME to .env.local."
    );
  }
  const local = ["localhost", "127.0.0.1", "::1"].includes(DB_HOST);
  const pool = mysql.createPool({
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    connectionLimit: 5,
    maxIdle: 4,
    idleTimeout: 60_000,
    enableKeepAlive: true,
    connectTimeout: 10_000,
    stringifyObjects: true,
    ...(!local && { ssl: { rejectUnauthorized: false } }),
  });
  pool.pool.on("connection", (connection) => {
    connection.query(
      "SET SESSION sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'",
      () => {}
    );
  });
  return drizzle(pool);
}

type InteractiveDatabase = ReturnType<typeof connect>;
const shared = globalThis as { interactiveDb?: InteractiveDatabase };

export const interactiveDb = () => (shared.interactiveDb ??= connect());
