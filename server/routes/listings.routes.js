/**
 * Listings REST API Router (/api/listings) — Activity 6 (MySQL + JWT Auth + 403 Ownership).
 * Public reads: GET / and GET /:id (supports search, category, maxPrice, and pagination).
 * Protected writes: POST, PUT, PATCH, DELETE require valid JWT; PUT/PATCH/DELETE enforce ownership (403).
 */

import { Router } from "express";
import { validateListingPayload } from "../../public/js/logic.js";
import {
  createListing,
  deleteListing,
  findListingById,
  findListings,
  updateListing,
} from "../db/listingsRepo.js";
import { requireAuth } from "../middleware/auth.js";
import { HttpError } from "../utils/httpError.js";

const router = Router();

const validateOrThrow400 = (payload) => {
  try {
    return validateListingPayload(payload);
  } catch (err) {
    throw new HttpError(400, err.message, { cause: err });
  }
};

const assertOwnership = (listing, user) => {
  if (listing.ownerId !== user.id && user.role !== "admin") {
    throw new HttpError(403, "Forbidden: you can only edit or delete your own listings.");
  }
};

// GET /api/listings — public list with optional search, category, maxPrice, and pagination
router.get("/", async (req, res, next) => {
  try {
    const query = String(req.query.q ?? "").trim();
    const category = String(req.query.category ?? "all").trim() || "all";
    const maxPriceRaw = String(req.query.maxPrice ?? "").trim();
    const pageRaw = String(req.query.page ?? "").trim();
    const limitRaw = String(req.query.limit ?? "").trim();

    let maxPrice = null;
    if (maxPriceRaw !== "") {
      const parsedMax = Number(maxPriceRaw);
      if (!Number.isFinite(parsedMax) || parsedMax < 0) {
        throw new HttpError(400, "maxPrice query parameter must be a non-negative number.");
      }
      maxPrice = parsedMax;
    }

    let page = null;
    let limit = null;
    if (pageRaw !== "" || limitRaw !== "") {
      page = pageRaw === "" ? 1 : Number(pageRaw);
      limit = limitRaw === "" ? 6 : Number(limitRaw);
      if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 50) {
        throw new HttpError(400, "page must be >= 1 and limit must be between 1 and 50.");
      }
    }

    const { totalCount, items } = await findListings({
      query,
      category,
      maxPrice,
      page,
      limit,
    });

    const response = {
      count: items.length,
      totalCount,
      data: items,
    };

    if (page !== null && limit !== null) {
      response.pagination = {
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(totalCount / limit)),
      };
    }

    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
});

// GET /api/listings/:id — public single listing lookup (200 / 404)
router.get("/:id", async (req, res, next) => {
  try {
    const listing = await findListingById(req.params.id);
    if (!listing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    res.status(200).json({ data: listing });
  } catch (err) {
    next(err);
  }
});

// POST /api/listings — protected create (201 / 400 / 401)
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const normalized = validateOrThrow400(req.body);
    const created = await createListing(normalized, req.user.id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PUT /api/listings/:id — protected full update with ownership check (200 / 400 / 401 / 403 / 404)
router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const existing = await findListingById(req.params.id);
    if (!existing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    assertOwnership(existing, req.user);

    const normalized = validateOrThrow400(req.body);
    const updated = await updateListing(req.params.id, normalized);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/listings/:id — protected partial update with ownership check (200 / 400 / 401 / 403 / 404)
router.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const existing = await findListingById(req.params.id);
    if (!existing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    assertOwnership(existing, req.user);

    const merged = { ...existing, ...req.body };
    const normalized = validateOrThrow400(merged);
    const updated = await updateListing(req.params.id, normalized);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/listings/:id — protected delete with ownership check (204 / 401 / 403 / 404)
router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const existing = await findListingById(req.params.id);
    if (!existing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    assertOwnership(existing, req.user);

    await deleteListing(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
