/**
 * MySQL Connection Pool & Configuration (Activity 6).
 * Reads DATABASE_URL from .env via dotenv and parses it safely for mysql2/promise.
 */

import "dotenv/config";
import mysql from "mysql2/promise";

export const parseDatabaseUrl = (rawUrl = process.env.DATABASE_URL) => {
  if (!rawUrl) {
    throw new Error(
      "DATABASE_URL is missing. Copy .env.example to .env and configure your MySQL connection URL.",
    );
  }

  const parsed = new URL(rawUrl);
  const database = parsed.pathname.replace(/^\//, "");
  if (!database) {
    throw new Error("DATABASE_URL must include a database name (e.g. /dorsu_campusmart).");
  }

  const sslParam = (parsed.searchParams.get("ssl-mode") || parsed.searchParams.get("ssl") || "")
    .trim()
    .toLowerCase();
  const useSsl =
    process.env.DB_SSL === "true" ||
    sslParam === "required" ||
    sslParam === "true" ||
    sslParam === "1";

  return {
    host: parsed.hostname || "localhost",
    port: Number(parsed.port) || 3306,
    user: decodeURIComponent(parsed.username || "root"),
    password: decodeURIComponent(parsed.password || ""),
    database,
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  };
};

let pool = null;

/**
 * Returns the shared mysql2/promise pool (lazily created on first DB query).
 */
export const getPool = () => {
  if (!pool) {
    const config = parseDatabaseUrl();
    pool = mysql.createPool({
      ...config,
      waitForConnections: true,
      connectionLimit: 10,
      dateStrings: true,
      allowPublicKeyRetrieval: true,
    });
  }
  return pool;
};

/**
 * Allows closing the shared pool cleanly during scripts or tests.
 */
export const closePool = async () => {
  if (pool) {
    await pool.end();
    pool = null;
  }
};
