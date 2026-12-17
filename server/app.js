/**
 * Express Application Factory (Activity 6).
 * Middleware order is explicit and intentional:
 *   1. requestLogger — logs every incoming request and response time
 *   2. express.json() — parses JSON bodies before route handlers run
 *   3. express.static(public/) — serves the vanilla HTML/CSS/JS frontend
 *   4. /api/auth router — handles registration, login (bcrypt + JWT), and /me
 *   5. /api/listings router — handles MySQL-backed CRUD with JWT + 403 ownership checks
 *   6. notFoundHandler — returns 404 JSON for unmatched routes
 *   7. errorHandler — 4-argument centralized error handler (must be last)
 */

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { errorHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/logger.js";
import { notFoundHandler } from "./middleware/notFound.js";
import authRouter from "./routes/auth.routes.js";
import listingsRouter from "./routes/listings.routes.js";
import uploadsRouter from "./routes/uploads.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const app = express();

// 1. Request logger
app.use(requestLogger);

// 2. JSON body parser (6mb limit supports validated 4 MB base64 image uploads)
app.use(express.json({ limit: "6mb" }));

// 3. Static frontend assets (serves only public/, never server code or .env)
app.use(express.static(publicDir));

// 4. REST API routers
app.use("/api/auth", authRouter);
app.use("/api/uploads", uploadsRouter);
app.use("/api/listings", listingsRouter);

// 5. 404 handler for unmatched routes
app.use(notFoundHandler);

// 6. Centralized error handler (must remain last)
app.use(errorHandler);

export default app;
