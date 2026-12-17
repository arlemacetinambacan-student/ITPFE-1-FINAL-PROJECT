/**
 * Authentication REST Router (/api/auth) — Activity 6.
 * Handles registration (bcrypt hash), login (bcrypt compare + JWT), and current user profile (/me).
 */

import bcrypt from "bcrypt";
import { Router } from "express";
import { validateLoginField, validateRegisterField } from "../../public/js/validation.js";
import { createUser, findUserByEmail, findUserById, mapPublicUser } from "../db/usersRepo.js";
import { requireAuth, signAuthToken } from "../middleware/auth.js";
import { HttpError } from "../utils/httpError.js";

const router = Router();
const BCRYPT_ROUNDS = 10;

// POST /api/auth/register — create a new student account (201 / 400 / 409)
router.post("/register", async (req, res, next) => {
  try {
    const fullName = String(req.body?.fullName ?? "").trim();
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");
    const department = String(req.body?.department ?? "DOrSU Student").trim() || "DOrSU Student";

    const nameErr = validateRegisterField("fullName", fullName);
    if (nameErr) throw new HttpError(400, nameErr);

    const emailErr = validateRegisterField("email", email);
    if (emailErr) throw new HttpError(400, emailErr);

    const passwordErr = validateRegisterField("password", password);
    if (passwordErr) throw new HttpError(400, passwordErr);

    const existing = await findUserByEmail(email);
    if (existing) {
      throw new HttpError(409, "An account with that email already exists.");
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await createUser({ fullName, email, department, passwordHash });
    const token = signAuthToken(user);

    res.status(201).json({ token, user });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login — verify credentials with bcrypt and issue JWT (200 / 400 / 401)
router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");

    const emailErr = validateLoginField("email", email);
    if (emailErr) throw new HttpError(400, emailErr);

    const passwordErr = validateLoginField("password", password);
    if (passwordErr) throw new HttpError(400, passwordErr);

    const userRow = await findUserByEmail(email);
    if (!userRow) {
      throw new HttpError(401, "Invalid email or password.");
    }

    const matches = await bcrypt.compare(password, userRow.password_hash);
    if (!matches) {
      throw new HttpError(401, "Invalid email or password.");
    }

    const user = mapPublicUser(userRow);
    const token = signAuthToken(user);

    res.status(200).json({ token, user });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me — returns the authenticated user's profile (200 / 401)
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      throw new HttpError(401, "Account no longer exists. Please log in again.");
    }
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
});

export default router;
