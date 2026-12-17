/**
 * Pure client-side business logic module (Activity 2).
 * Contains ZERO DOM code (no document, window, or storage references).
 * Every function validates its inputs and throws a descriptive Error on invalid values.
 */

export const ALLOWED_CATEGORIES = [
  "Textbooks",
  "Gadgets",
  "Uniforms",
  "Dorm Gear",
  "Supplies",
];

export const ALLOWED_CONDITIONS = ["Brand New", "Like New", "Good", "Fair"];

export const MIN_LISTING_PRICE = 20;
export const MAX_LISTING_PRICE = 50000;
export const MAX_QUANTITY = 10;
export const MAX_DISCOUNT_PERCENT = 50;
export const MAX_GROUP_SIZE = 6;
export const CAMPUS_DROPOFF_FEE = 25;

const phpFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const campusDateFormatter = new Intl.DateTimeFormat("en-PH", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Formats a finite number into Philippine Pesos using Intl.NumberFormat.
 */
export const formatPhp = (amount) => {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    throw new Error("Amount must be a valid finite number.");
  }
  return phpFormatter.format(amount);
};

/**
 * Parses a YYYY-MM-DD calendar string into a UTC Date, throwing on invalid input.
 */
const parseIsoCalendarDate = (dateStr) => {
  if (typeof dateStr !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    throw new Error("Date must be in YYYY-MM-DD format.");
  }

  const [year, month, day] = dateStr.trim().split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error(`"${dateStr}" is not a valid calendar date.`);
  }

  return parsed;
};

/**
 * Formats a YYYY-MM-DD date string using Intl.DateTimeFormat (e.g., "Dec 20, 2026").
 */
export const formatCampusDate = (dateStr) => {
  const parsed = parseIsoCalendarDate(dateStr);
  return campusDateFormatter.format(parsed);
};

/**
 * Calculates how many calendar days remain until a listing's pickup date.
 */
export const computePickupStatus = (pickupDateStr, referenceDateStr = null) => {
  const pickupDate = parseIsoCalendarDate(pickupDateStr);

  const referenceDate = referenceDateStr
    ? parseIsoCalendarDate(referenceDateStr)
    : (() => {
        const now = new Date();
        return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      })();

  const msPerDay = 86_400_000;
  const daysRemaining = Math.round((pickupDate.getTime() - referenceDate.getTime()) / msPerDay);

  if (daysRemaining < 0) {
    const overdue = Math.abs(daysRemaining);
    return {
      daysRemaining,
      label: `Pickup date passed (${overdue} ${overdue === 1 ? "day" : "days"} ago)`,
    };
  }

  if (daysRemaining === 0) {
    return { daysRemaining: 0, label: "Available for pickup today" };
  }

  return {
    daysRemaining,
    label: `Pickup in ${daysRemaining} ${daysRemaining === 1 ? "day" : "days"}`,
  };
};

/**
 * Calculates subtotal, negotiated discount, optional campus drop-off fee, and total cost.
 */
export const calculateDealSummary = ({
  unitPrice,
  quantity = 1,
  discountPercent = 0,
  includeDropoff = false,
  dropoffFee = CAMPUS_DROPOFF_FEE,
}) => {
  if (typeof unitPrice !== "number" || !Number.isFinite(unitPrice) || unitPrice < MIN_LISTING_PRICE || unitPrice > MAX_LISTING_PRICE) {
    throw new Error(`Unit price must be between ${formatPhp(MIN_LISTING_PRICE)} and ${formatPhp(MAX_LISTING_PRICE)}.`);
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    throw new Error(`Quantity must be a whole number from 1 to ${MAX_QUANTITY}.`);
  }

  if (typeof discountPercent !== "number" || !Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > MAX_DISCOUNT_PERCENT) {
    throw new Error(`Discount must be between 0% and ${MAX_DISCOUNT_PERCENT}%.`);
  }

  if (typeof dropoffFee !== "number" || !Number.isFinite(dropoffFee) || dropoffFee < 0) {
    throw new Error("Drop-off fee must be zero or a positive number.");
  }

  const subtotal = unitPrice * quantity;
  const discountAmount = Number(((subtotal * discountPercent) / 100).toFixed(2));
  const deliveryCost = includeDropoff ? dropoffFee : 0;
  const total = Number((subtotal - discountAmount + deliveryCost).toFixed(2));

  return {
    subtotal,
    discountAmount,
    deliveryCost,
    total,
  };
};

/**
 * Splits a positive total amount evenly across classmates sharing a purchase.
 */
export const calculatePerPersonShare = (totalAmount, groupSize) => {
  if (typeof totalAmount !== "number" || !Number.isFinite(totalAmount) || totalAmount <= 0) {
    throw new Error("Total amount must be greater than PHP 0.");
  }

  if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > MAX_GROUP_SIZE) {
    throw new Error(`Group size must be a whole number between 1 and ${MAX_GROUP_SIZE}.`);
  }

  return Number((totalAmount / groupSize).toFixed(2));
};

/**
 * Validates and normalizes a complete listing payload according to marketplace business rules.
 * Throws an Error on the first violated rule.
 */
export const validateListingPayload = (payload) => {
  if (!payload || typeof payload !== "object") {
    throw new Error("Listing payload must be an object.");
  }

  const title = String(payload.title ?? "").trim();
  const category = String(payload.category ?? "").trim();
  const condition = String(payload.condition ?? "").trim();
  const pickupLocation = String(payload.pickupLocation ?? "").trim();
  const pickupDate = String(payload.pickupDate ?? "").trim();
  const description = String(payload.description ?? "").trim();
  const price = Number(payload.price);

  if (title.length < 5 || title.length > 80) {
    throw new Error("Listing title must be between 5 and 80 characters.");
  }

  if (!ALLOWED_CATEGORIES.includes(category)) {
    throw new Error(`Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}.`);
  }

  if (!Number.isInteger(price) || price < MIN_LISTING_PRICE || price > MAX_LISTING_PRICE) {
    throw new Error(`Price must be a whole number from ${MIN_LISTING_PRICE} to ${MAX_LISTING_PRICE}.`);
  }

  if (!ALLOWED_CONDITIONS.includes(condition)) {
    throw new Error(`Condition must be one of: ${ALLOWED_CONDITIONS.join(", ")}.`);
  }

  if (!pickupLocation) {
    throw new Error("Pickup location is required.");
  }

  // Validates calendar date format & existence (throws on invalid date)
  parseIsoCalendarDate(pickupDate);

  if (description.length < 20 || description.length > 500) {
    throw new Error("Description must be between 20 and 500 characters.");
  }

  return {
    title,
    category,
    price,
    condition,
    pickupLocation,
    pickupDate,
    description,
    image: String(payload.image ?? "./assets/images/item-textbook.webp").trim(),
  };
};
