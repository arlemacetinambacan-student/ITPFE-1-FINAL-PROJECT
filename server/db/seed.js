/**
 * Database Seed Script (`npm run seed`) — Activity 6.
 * Creates the MySQL database & tables if missing, hashes sample account passwords with bcrypt,
 * and inserts 3 sample users + 6 sample listings linked by owner_id.
 */

import "dotenv/config";
import bcrypt from "bcrypt";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { SEED_LISTINGS } from "../../public/js/data.js";
import { parseDatabaseUrl } from "./connection.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BCRYPT_ROUNDS = 10;

const SAMPLE_USERS = [
  {
    fullName: "Camille Reyes",
    email: "camille.reyes@dorsu.edu.ph",
    department: "BSIT 3A",
    role: "student",
    password: "Password123",
  },
  {
    fullName: "Marco Villanueva",
    email: "marco.villanueva@dorsu.edu.ph",
    department: "BSCE 4B",
    role: "student",
    password: "Password123",
  },
  {
    fullName: "Arlem Ace Tinambacan",
    email: "arlem.tinambacan@dorsu.edu.ph",
    department: "BSIT 3A",
    role: "admin",
    password: "AdminPassword123",
  },
];

// Assign seed listings across real sample users so ownership (403) checks are easy to demonstrate
const LISTING_OWNER_EMAILS = {
  "cm-101": "camille.reyes@dorsu.edu.ph",
  "cm-102": "marco.villanueva@dorsu.edu.ph",
  "cm-103": "camille.reyes@dorsu.edu.ph",
  "cm-104": "marco.villanueva@dorsu.edu.ph",
  "cm-105": "marco.villanueva@dorsu.edu.ph",
  "cm-106": "camille.reyes@dorsu.edu.ph",
  "cm-107": "camille.reyes@dorsu.edu.ph",
  "cm-108": "marco.villanueva@dorsu.edu.ph",
  "cm-109": "camille.reyes@dorsu.edu.ph",
  "cm-110": "marco.villanueva@dorsu.edu.ph",
};

const seed = async () => {
  const config = parseDatabaseUrl();

  // 1. Connect without selecting a DB first so we can CREATE DATABASE IF NOT EXISTS
  const bootstrapConn = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    allowPublicKeyRetrieval: true,
  });

  try {
    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
  } finally {
    await bootstrapConn.end();
  }

  // 2. Connect to the target database and run schema.sql
  const conn = await mysql.createConnection({
    ...config,
    multipleStatements: true,
    dateStrings: true,
    allowPublicKeyRetrieval: true,
  });

  try {
    const schemaSql = await readFile(path.join(__dirname, "schema.sql"), "utf8");
    await conn.query(schemaSql);

    // 3. Upsert sample users with bcrypt-hashed passwords
    const emailToId = new Map();
    for (const user of SAMPLE_USERS) {
      const passwordHash = await bcrypt.hash(user.password, BCRYPT_ROUNDS);
      await conn.execute(
        `INSERT INTO users (full_name, email, department, role, password_hash)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           full_name = VALUES(full_name),
           department = VALUES(department),
           role = VALUES(role),
           password_hash = VALUES(password_hash)`,
        [user.fullName, user.email, user.department, user.role, passwordHash],
      );

      const [rows] = await conn.execute("SELECT id FROM users WHERE email = ?", [user.email]);
      emailToId.set(user.email, rows[0].id);
    }

    // 4. Upsert sample listings referencing owner_id
    for (const item of SEED_LISTINGS) {
      const ownerEmail = LISTING_OWNER_EMAILS[item.id] ?? SAMPLE_USERS[0].email;
      const ownerId = emailToId.get(ownerEmail);

      await conn.execute(
        `INSERT INTO listings (
           id, owner_id, title, category, price, item_condition,
           pickup_location, pickup_date, posted_date, image, image_alt, description
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           owner_id = VALUES(owner_id),
           title = VALUES(title),
           category = VALUES(category),
           price = VALUES(price),
           item_condition = VALUES(item_condition),
           pickup_location = VALUES(pickup_location),
           pickup_date = VALUES(pickup_date),
           image = VALUES(image),
           image_alt = VALUES(image_alt),
           description = VALUES(description)`,
        [
          item.id,
          ownerId,
          item.title,
          item.category,
          item.price,
          item.condition,
          item.pickupLocation,
          item.pickupDate,
          item.postedDate,
          item.image,
          item.imageAlt,
          item.description,
        ],
      );
    }

    console.log(
      `Seed complete on MySQL database "${config.database}": ${SAMPLE_USERS.length} users, ${SEED_LISTINGS.length} listings.`,
    );
  } finally {
    await conn.end();
  }
};

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exitCode = 1;
});
