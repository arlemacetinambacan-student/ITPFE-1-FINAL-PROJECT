/**
 * MVC Model (Activity 3).
 * Holds all application state (listings, filters, selected item, calculator inputs)
 * and delegates business rules to logic.js. Contains ZERO DOM code.
 */

import { SEED_LISTINGS } from "./data.js";
import {
  calculateDealSummary,
  calculatePerPersonShare,
  computePickupStatus,
  formatCampusDate,
  formatPhp,
  validateListingPayload,
} from "./logic.js";

const STORAGE_KEY = "campusmart_listings_v1";

export const state = {
  listings: [],
  filtered: [],
  filters: {
    query: "",
    category: "all",
    maxPrice: "",
  },
  selectedId: null,
  calculator: {
    quantity: 1,
    discountPercent: 0,
    groupSize: 1,
    includeDropoff: false,
  },
};

const readStoredListings = () => {
  try {
    if (typeof localStorage === "undefined") {
      return structuredClone(SEED_LISTINGS);
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(SEED_LISTINGS);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : structuredClone(SEED_LISTINGS);
  } catch {
    return structuredClone(SEED_LISTINGS);
  }
};

const persistListings = () => {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.listings));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
};

/**
 * Enriches a raw listing with display-ready formatted PHP price & dates via logic.js.
 */
export const formatListingForView = (listing) => {
  let formattedPrice = "Invalid price";
  let formattedPickupDate = listing.pickupDate;
  let formattedPostedDate = listing.postedDate;
  let pickupStatusLabel = "";

  try {
    formattedPrice = formatPhp(Number(listing.price));
    formattedPickupDate = formatCampusDate(listing.pickupDate);
    formattedPostedDate = formatCampusDate(listing.postedDate);
    pickupStatusLabel = computePickupStatus(listing.pickupDate).label;
  } catch (err) {
    pickupStatusLabel = err.message;
  }

  return {
    ...structuredClone(listing),
    formattedPrice,
    formattedPickupDate,
    formattedPostedDate,
    pickupStatusLabel,
  };
};

export const applyFilters = () => {
  const query = state.filters.query.trim().toLowerCase();
  const category = state.filters.category;
  const maxPrice = state.filters.maxPrice.trim();

  state.filtered = state.listings.filter(
    ({ title, sellerName, pickupLocation, category: itemCat, price }) => {
      const matchesQuery =
        query === "" ||
        title.toLowerCase().includes(query) ||
        sellerName.toLowerCase().includes(query) ||
        pickupLocation.toLowerCase().includes(query);

      const matchesCategory = category === "all" || itemCat === category;
      const matchesPrice = maxPrice === "" || Number(price) <= Number(maxPrice);

      return matchesQuery && matchesCategory && matchesPrice;
    },
  );
};

export const loadListings = () => {
  state.listings = readStoredListings();
  applyFilters();
  return getFilteredListings();
};

export const getFilteredListings = () =>
  state.filtered.map(formatListingForView);

export const setFilters = (partialFilters) => {
  state.filters = { ...state.filters, ...partialFilters };
  applyFilters();
  return getFilteredListings();
};

export const resetFilters = () => {
  state.filters = { query: "", category: "all", maxPrice: "" };
  applyFilters();
  return getFilteredListings();
};

export const selectListing = (id) => {
  const found =
    (id ? state.listings.find((item) => item.id === id) : state.listings[0]) ??
    null;

  state.selectedId = found ? found.id : null;
  state.calculator = {
    quantity: 1,
    discountPercent: 0,
    groupSize: 1,
    includeDropoff: false,
  };

  return found ? formatListingForView(found) : null;
};

export const getSelectedListing = () => {
  if (!state.selectedId) return null;
  const found = state.listings.find((item) => item.id === state.selectedId);
  return found ? formatListingForView(found) : null;
};

export const updateCalculator = (partialInputs) => {
  state.calculator = { ...state.calculator, ...partialInputs };
};

/**
 * Computes formatted breakdown values for the currently selected listing.
 * Throws a descriptive Error if calculator inputs violate business rules.
 */
export const computeSelectedDealBreakdown = () => {
  const listing = state.listings.find((item) => item.id === state.selectedId);
  if (!listing) {
    throw new Error("No listing selected.");
  }

  const { quantity, discountPercent, groupSize, includeDropoff } = state.calculator;

  const { subtotal, discountAmount, deliveryCost, total } = calculateDealSummary({
    unitPrice: Number(listing.price),
    quantity,
    discountPercent,
    includeDropoff,
  });

  const perPerson = calculatePerPersonShare(total, groupSize);

  return {
    subtotalFormatted: formatPhp(subtotal),
    discountFormatted: `-${formatPhp(discountAmount)}`,
    deliveryFormatted: formatPhp(deliveryCost),
    totalFormatted: formatPhp(total),
    perPersonFormatted: formatPhp(perPerson),
    groupSize,
  };
};

export const saveListing = (rawPayload, editId = null) => {
  const normalized = validateListingPayload(rawPayload);
  const existingIndex = editId
    ? state.listings.findIndex((item) => item.id === editId)
    : -1;

  if (existingIndex >= 0) {
    const updated = { ...state.listings[existingIndex], ...normalized };
    state.listings = state.listings.with(existingIndex, updated);
    persistListings();
    applyFilters();
    return formatListingForView(updated);
  }

  const created = {
    ...normalized,
    id: `cm-${Date.now().toString().slice(-4)}`,
    postedDate: new Date().toISOString().slice(0, 10),
    sellerName: "Student Seller",
    sellerDepartment: "DOrSU Student",
    imageAlt: `${normalized.title} listing preview`,
  };
  state.listings = [created, ...state.listings];
  persistListings();
  applyFilters();
  return formatListingForView(created);
};

export const deleteListing = (id) => {
  const exists = state.listings.some((item) => item.id === id);
  if (!exists) {
    throw new Error("Listing not found.");
  }
  state.listings = state.listings.filter((item) => item.id !== id);
  if (state.selectedId === id) {
    state.selectedId = null;
  }
  persistListings();
  applyFilters();
  return true;
};
