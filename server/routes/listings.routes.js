/**
 * Listings REST API Router (/api/listings) — Activity 5.
 * Implements full CRUD with async/await handlers, server-side validation, and proper HTTP status codes.
 */

import { Router } from "express";
import { validateListingPayload } from "../../public/js/logic.js";
import {
  createListingRecord,
  deleteListingRecord,
  findListing,
  readAllListings,
  updateListingRecord,
} from "../data/listingsStore.js";
import { HttpError } from "../utils/httpError.js";

const router = Router();

const validateOrThrow400 = (payload) => {
  try {
    return validateListingPayload(payload);
  } catch (err) {
    throw new HttpError(400, err.message, { cause: err });
  }
};

// GET /api/listings — list all (with optional q, category, maxPrice query filters)
router.get("/", async (req, res, next) => {
  try {
    const listings = await readAllListings();
    const query = String(req.query.q ?? "").trim().toLowerCase();
    const category = String(req.query.category ?? "all").trim();
    const maxPriceRaw = String(req.query.maxPrice ?? "").trim();

    if (maxPriceRaw !== "" && (!Number.isFinite(Number(maxPriceRaw)) || Number(maxPriceRaw) < 0)) {
      throw new HttpError(400, "maxPrice query parameter must be a non-negative number.");
    }

    const filtered = listings.filter(
      ({ title, sellerName, pickupLocation, category: itemCat, price }) => {
        const matchesQuery =
          query === "" ||
          title.toLowerCase().includes(query) ||
          sellerName.toLowerCase().includes(query) ||
          pickupLocation.toLowerCase().includes(query);

        const matchesCategory = category === "" || category === "all" || itemCat === category;
        const matchesPrice = maxPriceRaw === "" || Number(price) <= Number(maxPriceRaw);

        return matchesQuery && matchesCategory && matchesPrice;
      },
    );

    res.status(200).json({ count: filtered.length, data: filtered });
  } catch (err) {
    next(err);
  }
});

// GET /api/listings/:id — get a single listing by ID
router.get("/:id", async (req, res, next) => {
  try {
    const listing = await findListing(req.params.id);
    if (!listing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    res.status(200).json({ data: listing });
  } catch (err) {
    next(err);
  }
});

// POST /api/listings — create a new listing (201 Created / 400 Bad Request)
router.post("/", async (req, res, next) => {
  try {
    const normalized = validateOrThrow400(req.body);
    const created = await createListingRecord(normalized);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PUT /api/listings/:id — replace an existing listing (200 OK / 400 / 404)
router.put("/:id", async (req, res, next) => {
  try {
    const existing = await findListing(req.params.id);
    if (!existing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }

    const normalized = validateOrThrow400(req.body);
    const updated = await updateListingRecord(req.params.id, normalized);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/listings/:id — partially update an existing listing (200 OK / 400 / 404)
router.patch("/:id", async (req, res, next) => {
  try {
    const existing = await findListing(req.params.id);
    if (!existing) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }

    const merged = { ...existing, ...req.body };
    const normalized = validateOrThrow400(merged);
    const updated = await updateListingRecord(req.params.id, normalized);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/listings/:id — delete a listing (204 No Content / 404)
router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await deleteListingRecord(req.params.id);
    if (!deleted) {
      throw new HttpError(404, `Listing "${req.params.id}" was not found.`);
    }
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
