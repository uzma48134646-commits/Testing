import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "Assignment2-db",
  password: process.env.DB_PASSWORD || "eb7mr109",
  port: process.env.DB_PORT || 5432,
});