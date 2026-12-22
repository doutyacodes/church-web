/** @type {import("drizzle-kit").Config} */
const drizzleConfig = {
  schema: "./utils/schema/schema.ts",
  dialect: "mysql",
  dbCredentials: {
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    database: process.env.DB_DATABASE || "church_matrimony",
    password: process.env.DB_PASSWORD || "",
    port: Number(process.env.DB_PORT || 3306),
  },
};

export default drizzleConfig;
