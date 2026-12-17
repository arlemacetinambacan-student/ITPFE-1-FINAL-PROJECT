/**
 * MVC Model (Activity 6 — connected to MySQL-backed Express API + JWT Auth).
 * Holds application state and performs async fetch calls to /api/auth and /api/listings.
 * Contains ZERO DOM code.
 */

import {
  calculateDealSummary,
  calculatePerPersonShare,
  computePickupStatus,
  formatCampusDate,
  formatPhp,
  validateListingPayload,
} from "./logic.js";

const API_LISTINGS = "/api/listings";
const API_AUTH = "/api/auth";
const AUTH_STORAGE_KEY = "campusmart_auth_v1";
const REQUEST_TIMEOUT_MS = 8_000;

export const state = {
  listings: [],
  filtered: [],
  filters: {
    query: "",
    category: "all",
    maxPrice: "",
  },
  pagination: {
    page: 1,
    pageSize: 6,
  },
  selectedId: null,
  calculator: {
    quantity: 1,
    discountPercent: 0,
    groupSize: 1,
    includeDropoff: false,
  },
  auth: {
    token: null,
    user: null,
  },
};

const loadStoredAuth = () => {
  if (typeof localStorage === "undefined") return;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed?.token && parsed?.user) {
      state.auth = { token: parsed.token, user: parsed.user };
    }
  } catch {
    // Ignore malformed storage values
  }
};

const saveStoredAuth = () => {
  if (typeof localStorage === "undefined") return;
  try {
    if (state.auth.token && state.auth.user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state.auth));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota issues
  }
};

loadStoredAuth();

export const getCurrentUser = () =>
  state.auth.user ? structuredClone(state.auth.user) : null;

export const logoutUser = () => {
  state.auth = { token: null, user: null };
  saveStoredAuth();
};

const apiRequest = async (url, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers ?? {}),
  };

  if (state.auth.token) {
    headers.Authorization = `Bearer ${state.auth.token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (response.status === 204) {
      return null;
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.error || `Request failed with HTTP ${response.status}.`);
      error.status = response.status;
      throw error;
    }

    return payload;
  } catch (err) {
    if (err instanceof DOMException && err.name === "TimeoutError") {
      throw new Error("Server took too long to respond. Please try again.", { cause: err });
    }
    throw err;
  }
};

export const loginUser = async ({ email, password }) => {
  const result = await apiRequest(`${API_AUTH}/login`, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  state.auth = { token: result.token, user: result.user };
  saveStoredAuth();
  return getCurrentUser();
};

export const registerUser = async ({ fullName, email, password, department }) => {
  const result = await apiRequest(`${API_AUTH}/register`, {
    method: "POST",
    body: JSON.stringify({ fullName, email, password, department }),
  });

  state.auth = { token: result.token, user: result.user };
  saveStoredAuth();
  return getCurrentUser();
};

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

export const loadListings = async () => {
  const result = await apiRequest(API_LISTINGS, { method: "GET" });
  state.listings = Array.isArray(result?.data) ? result.data : [];
  applyFilters();
  return getFilteredListings();
};

export const loadListingById = async (id) => {
  let listing = null;

  if (id) {
    const result = await apiRequest(`${API_LISTINGS}/${encodeURIComponent(id)}`, {
      method: "GET",
    });
    listing = result?.data ?? null;
  } else {
    const all = await loadListings();
    listing = all[0] ?? null;
  }

  state.selectedId = listing ? listing.id : null;
  state.calculator = {
    quantity: 1,
    discountPercent: 0,
    groupSize: 1,
    includeDropoff: false,
  };

  if (listing) {
    const idx = state.listings.findIndex((item) => item.id === listing.id);
    if (idx >= 0) {
      state.listings = state.listings.with(idx, listing);
    } else {
      state.listings = [listing, ...state.listings];
    }
  }

  return listing ? formatListingForView(listing) : null;
};

export const getFilteredListings = () =>
  state.filtered.map(formatListingForView);

export const getPaginatedListings = () => {
  const totalCount = state.filtered.length;
  const { pageSize } = state.pagination;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(Math.max(1, state.pagination.page), totalPages);
  state.pagination.page = safePage;

  const start = (safePage - 1) * pageSize;
  const items = state.filtered.slice(start, start + pageSize).map(formatListingForView);

  return {
    items,
    totalCount,
    page: safePage,
    totalPages,
  };
};

export const setPage = (delta) => {
  state.pagination.page += delta;
  return getPaginatedListings();
};

export const setFilters = (partialFilters) => {
  state.filters = { ...state.filters, ...partialFilters };
  state.pagination.page = 1;
  applyFilters();
  return getPaginatedListings();
};

export const resetFilters = () => {
  state.filters = { query: "", category: "all", maxPrice: "" };
  state.pagination.page = 1;
  applyFilters();
  return getPaginatedListings();
};

export const updateCalculator = (partialInputs) => {
  state.calculator = { ...state.calculator, ...partialInputs };
};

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

export const saveListing = async (rawPayload, editId = null) => {
  let imageUrl = rawPayload.image;

  if (rawPayload.imageDataUrl) {
    const uploaded = await apiRequest("/api/uploads", {
      method: "POST",
      body: JSON.stringify({ dataUrl: rawPayload.imageDataUrl }),
    });
    if (uploaded?.url) {
      imageUrl = uploaded.url;
    }
  }

  const normalized = validateListingPayload({
    ...rawPayload,
    image: imageUrl,
  });

  const isEdit = Boolean(editId);
  const endpoint = isEdit ? `${API_LISTINGS}/${encodeURIComponent(editId)}` : API_LISTINGS;
  const method = isEdit ? "PUT" : "POST";

  const result = await apiRequest(endpoint, {
    method,
    body: JSON.stringify(normalized),
  });

  const saved = result?.data;
  if (!saved) {
    throw new Error("Server returned an unexpected response while saving listing.");
  }

  const idx = state.listings.findIndex((item) => item.id === saved.id);
  state.listings = idx >= 0 ? state.listings.with(idx, saved) : [saved, ...state.listings];
  applyFilters();

  return formatListingForView(saved);
};

export const deleteListing = async (id) => {
  await apiRequest(`${API_LISTINGS}/${encodeURIComponent(id)}`, { method: "DELETE" });
  state.listings = state.listings.filter((item) => item.id !== id);
  if (state.selectedId === id) {
    state.selectedId = null;
  }
  applyFilters();
  return true;
};
