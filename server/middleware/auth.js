/**
 * JWT Authentication Middleware & Token Helpers (Activity 6).
 */

import jwt from "jsonwebtoken";
import { HttpError } from "../utils/httpError.js";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is missing in environment configuration (.env).");
  }
  return secret;
};

/**
 * Signs a short-lived JWT containing the user's ID, email, full name, and role.
 */
export const signAuthToken = (user) =>
  jwt.sign(
    {
      sub: String(user.id),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || "2h" },
  );

/**
 * Express middleware that verifies `Authorization: Bearer <token>`.
 * Rejects missing, malformed, or expired tokens with 401 Unauthorized.
 */
export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization ?? "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new HttpError(401, "Authentication required. Please log in first."));
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.user = {
      id: Number(payload.sub),
      email: payload.email,
      fullName: payload.fullName,
      role: payload.role || "student",
    };
    return next();
  } catch (err) {
    return next(
      new HttpError(401, "Invalid or expired authentication token. Please log in again.", {
        cause: err,
      }),
    );
  }
};
