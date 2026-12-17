/**
 * MySQL Users Repository (Activity 6).
 * Uses parameterized SQL queries and separates public user fields from password_hash.
 */

import { getPool } from "./connection.js";

export const mapPublicUser = (row) => ({
  id: row.id,
  fullName: row.full_name,
  email: row.email,
  department: row.department,
  role: row.role,
  createdAt: row.created_at,
});

export const findUserByEmail = async (email) => {
  const [rows] = await getPool().execute(
    `SELECT id, full_name, email, department, role, password_hash, created_at
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [email.trim().toLowerCase()],
  );
  return rows[0] ?? null;
};

export const findUserById = async (id) => {
  const [rows] = await getPool().execute(
    `SELECT id, full_name, email, department, role, created_at
     FROM users
     WHERE id = ?
     LIMIT 1`,
    [id],
  );
  return rows[0] ? mapPublicUser(rows[0]) : null;
};

export const createUser = async ({
  fullName,
  email,
  department = "DOrSU Student",
  role = "student",
  passwordHash,
}) => {
  const normalizedEmail = email.trim().toLowerCase();
  const [result] = await getPool().execute(
    `INSERT INTO users (full_name, email, department, role, password_hash)
     VALUES (?, ?, ?, ?, ?)`,
    [fullName.trim(), normalizedEmail, department.trim(), role, passwordHash],
  );

  return findUserById(result.insertId);
};
