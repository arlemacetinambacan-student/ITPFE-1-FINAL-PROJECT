/**
 * Listing detail page script (Activities 1–2).
 * Formats PHP currency and dates via logic.js and includes a live Student Deal & Split Calculator
 * that catches thrown business-rule errors with try/catch.
 */

import { findListingById, loadListings } from "./data.js";
import {
  CAMPUS_DROPOFF_FEE,
  MAX_DISCOUNT_PERCENT,
  MAX_GROUP_SIZE,
  MAX_QUANTITY,
  calculateDealSummary,
  calculatePerPersonShare,
  computePickupStatus,
  formatCampusDate,
  formatPhp,
} from "./logic.js";

const createMetaItem = (label, value) => {
  const wrapper = document.createElement("div");
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  wrapper.append(dt, dd);
  return wrapper;
};

const createBreakdownRow = (label, value, isTotal = false) => {
  const row = document.createElement("div");
  row.className = isTotal ? "calc-row calc-row--total" : "calc-row";
  const left = document.createElement("span");
  left.textContent = label;
  const right = document.createElement("strong");
  right.textContent = value;
  row.append(left, right);
  return row;
};

const buildCalculatorSection = (listing) => {
  const section = document.createElement("section");
  section.className = "calculator-box";
  section.setAttribute("aria-labelledby", "calc-heading");

  const heading = document.createElement("h2");
  heading.id = "calc-heading";
  heading.textContent = "Student Deal & Group Split Calculator";

  const intro = document.createElement("p");
  intro.className = "muted";
  intro.textContent =
    "Estimate your total in PHP with quantity, student discount, optional dorm drop-off, or shared cost with classmates.";

  const controls = document.createElement("div");
  controls.className = "calc-controls";

  const makeNumberField = (id, labelText, defaultValue, min, max) => {
    const field = document.createElement("div");
    field.className = "field";

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;

    const input = document.createElement("input");
    input.type = "number";
    input.id = id;
    input.value = String(defaultValue);
    input.min = String(min);
    input.max = String(max);
    input.step = "1";
    input.inputMode = "numeric";

    field.append(label, input);
    return { field, input };
  };

  const qty = makeNumberField("calc-qty", `Quantity (1–${MAX_QUANTITY})`, 1, 1, MAX_QUANTITY);
  const discount = makeNumberField(
    "calc-discount",
    `Negotiated discount % (0–${MAX_DISCOUNT_PERCENT})`,
    0,
    0,
    MAX_DISCOUNT_PERCENT,
  );
  const group = makeNumberField(
    "calc-group",
    `Split with classmates (1–${MAX_GROUP_SIZE})`,
    1,
    1,
    MAX_GROUP_SIZE,
  );

  const dropoffWrap = document.createElement("div");
  dropoffWrap.className = "calc-check";

  const dropoffInput = document.createElement("input");
  dropoffInput.type = "checkbox";
  dropoffInput.id = "calc-dropoff";

  const dropoffLabel = document.createElement("label");
  dropoffLabel.htmlFor = "calc-dropoff";
  dropoffLabel.textContent = `Include campus dorm drop-off (+${formatPhp(CAMPUS_DROPOFF_FEE)})`;
  dropoffWrap.append(dropoffInput, dropoffLabel);

  controls.append(qty.field, discount.field, group.field);

  const breakdown = document.createElement("div");
  breakdown.className = "calc-breakdown";
  breakdown.setAttribute("aria-live", "polite");

  const updateCalculation = () => {
    try {
      const rawQty = qty.input.value.trim();
      const rawDiscount = discount.input.value.trim();
      const rawGroup = group.input.value.trim();

      const quantity = rawQty === "" ? Number.NaN : Number(rawQty);
      const discountPercent = rawDiscount === "" ? Number.NaN : Number(rawDiscount);
      const groupSize = rawGroup === "" ? Number.NaN : Number(rawGroup);

      const { subtotal, discountAmount, deliveryCost, total } = calculateDealSummary({
        unitPrice: Number(listing.price),
        quantity,
        discountPercent,
        includeDropoff: dropoffInput.checked,
      });

      const perPerson = calculatePerPersonShare(total, groupSize);

      breakdown.replaceChildren(
        createBreakdownRow("Subtotal", formatPhp(subtotal)),
        createBreakdownRow("Discount", `-${formatPhp(discountAmount)}`),
        createBreakdownRow("Dorm drop-off fee", formatPhp(deliveryCost)),
        createBreakdownRow("Total deal amount", formatPhp(total), true),
        createBreakdownRow(
          `Per person (${groupSize} ${groupSize === 1 ? "buyer" : "buyers"})`,
          formatPhp(perPerson),
          true,
        ),
      );
    } catch (err) {
      const errBox = document.createElement("p");
      errBox.className = "calc-error";
      errBox.setAttribute("role", "alert");
      errBox.textContent = err.message;
      breakdown.replaceChildren(errBox);
    }
  };

  [qty.input, discount.input, group.input, dropoffInput].forEach((el) => {
    el.addEventListener("input", updateCalculation);
    el.addEventListener("change", updateCalculation);
  });

  updateCalculation();

  section.append(heading, intro, controls, dropoffWrap, breakdown);
  return section;
};

const renderNotFound = (container, breadcrumbTitle) => {
  breadcrumbTitle.textContent = "Listing Not Found";
  document.title = "Listing Not Found | DOrSU CampusMart";

  const heading = document.createElement("h1");
  heading.id = "main-heading";
  heading.tabIndex = -1;
  heading.textContent = "Listing not found";

  const msg = document.createElement("p");
  msg.className = "lead";
  msg.textContent = "The listing you requested does not exist or may have been removed.";

  const actions = document.createElement("div");
  actions.className = "detail-actions";

  const backLink = document.createElement("a");
  backLink.className = "btn";
  backLink.href = "./index.html";
  backLink.textContent = "Back to All Listings";
  actions.append(backLink);

  container.replaceChildren(heading, msg, actions);
};

const initDetailPage = () => {
  const container = document.getElementById("item-detail");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");
  if (!container || !breadcrumbTitle) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const listing = requestedId ? findListingById(requestedId) : loadListings()[0];

  if (!listing) {
    renderNotFound(container, breadcrumbTitle);
    return;
  }

  const {
    id,
    title,
    category,
    price,
    condition,
    pickupLocation,
    pickupDate,
    postedDate,
    sellerName,
    sellerDepartment,
    image,
    imageAlt,
    description,
  } = listing;

  document.title = `${title} | DOrSU CampusMart`;
  breadcrumbTitle.textContent = title;

  let formattedPrice = "Invalid price";
  let formattedPickupDate = pickupDate;
  let formattedPostedDate = postedDate;
  let pickupStatusLabel = "";

  try {
    formattedPrice = formatPhp(Number(price));
    formattedPickupDate = formatCampusDate(pickupDate);
    formattedPostedDate = formatCampusDate(postedDate);
    pickupStatusLabel = computePickupStatus(pickupDate).label;
  } catch (err) {
    pickupStatusLabel = err.message;
  }

  const grid = document.createElement("div");
  grid.className = "detail-grid";

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.className = "detail-image";
  img.src = image;
  img.alt = imageAlt;
  img.width = 640;
  img.height = 420;
  img.fetchPriority = "high";
  figure.append(img);

  const info = document.createElement("div");

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = `${category} · ${condition}`;

  const heading = document.createElement("h1");
  heading.id = "main-heading";
  heading.tabIndex = -1;
  heading.textContent = title;

  const priceEl = document.createElement("p");
  priceEl.className = "price";
  priceEl.textContent = formattedPrice;

  const descEl = document.createElement("p");
  descEl.className = "lead";
  descEl.textContent = description;

  const metaList = document.createElement("dl");
  metaList.className = "detail-meta";
  metaList.append(
    createMetaItem("Seller", `${sellerName} (${sellerDepartment})`),
    createMetaItem("Pickup Spot", pickupLocation),
    createMetaItem("Available Pickup", `${formattedPickupDate} (${pickupStatusLabel})`),
    createMetaItem("Date Posted", formattedPostedDate),
  );

  const actions = document.createElement("div");
  actions.className = "detail-actions";

  const editLink = document.createElement("a");
  editLink.className = "btn";
  editLink.href = `./item-form.html?id=${encodeURIComponent(id)}`;
  editLink.textContent = "Edit This Listing";

  const backLink = document.createElement("a");
  backLink.className = "btn btn-secondary";
  backLink.href = "./index.html";
  backLink.textContent = "Back to Listings";

  actions.append(editLink, backLink);
  info.append(badge, heading, priceEl, descEl, metaList, actions);
  grid.append(figure, info);

  const calculator = buildCalculatorSection(listing);
  container.replaceChildren(grid, calculator);
};

initDetailPage();
