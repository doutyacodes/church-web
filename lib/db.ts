import mysql from "mysql2/promise";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@/utils/schema/schema";

declare global {
  var _churchMysqlPool: mysql.Pool | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DB_HOST &&
      process.env.DB_USER &&
      process.env.DB_DATABASE
  );
}

function getPool(): mysql.Pool {
  if (!globalThis._churchMysqlPool) {
    globalThis._churchMysqlPool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_DATABASE || "church_matrimony",
      port: Number(process.env.DB_PORT || 3306),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 2500,
    });
  }
  return globalThis._churchMysqlPool;
}

export const pool: mysql.Pool = getPool();
export const db: MySql2Database<typeof schema> = drizzle(pool, {
  schema,
  mode: "default",
});

export { schema };
