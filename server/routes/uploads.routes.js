/**
 * Protected Image Upload Router (/api/uploads).
 * Accepts a validated base64 image data URL from an authenticated student,
 * saves it to public/assets/uploads/, and returns the static relative URL.
 */

import { Router } from "express";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { requireAuth } from "../middleware/auth.js";
import { HttpError } from "../utils/httpError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.join(__dirname, "..", "..", "public", "assets", "uploads");
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

const MIME_TO_EXT = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const router = Router();

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const dataUrl = String(req.body?.dataUrl ?? "");
    const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);

    if (!match) {
      throw new HttpError(400, "Please upload a valid JPG, PNG, or WebP image.");
    }

    const [, mimeType, base64Data] = match;
    const buffer = Buffer.from(base64Data, "base64");

    if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
      throw new HttpError(400, "Image must be 4 MB or smaller.");
    }

    // Vercel serverless filesystem is read-only; return validated dataUrl directly
    if (process.env.VERCEL === "1") {
      res.status(201).json({ url: dataUrl });
      return;
    }

    const ext = MIME_TO_EXT[mimeType];
    const filename = `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

    await mkdir(UPLOADS_DIR, { recursive: true });
    await writeFile(path.join(UPLOADS_DIR, filename), buffer);

    res.status(201).json({
      url: `./assets/uploads/${filename}`,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
