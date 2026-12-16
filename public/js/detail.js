/**
 * Listing detail page script (Activity 1).
 * Reads ?id=... using URLSearchParams and builds semantic detail markup safely.
 */

import { findListingById, loadListings } from "./data.js";

const createMetaItem = (label, value) => {
  const wrapper = document.createElement("div");
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  wrapper.append(dt, dd);
  return wrapper;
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
  priceEl.textContent = `PHP ${price.toLocaleString("en-PH")}`;

  const descEl = document.createElement("p");
  descEl.className = "lead";
  descEl.textContent = description;

  const metaList = document.createElement("dl");
  metaList.className = "detail-meta";
  metaList.append(
    createMetaItem("Seller", `${sellerName} (${sellerDepartment})`),
    createMetaItem("Pickup Spot", pickupLocation),
    createMetaItem("Available Pickup", pickupDate),
    createMetaItem("Date Posted", postedDate),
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

  container.replaceChildren(grid);
};

initDetailPage();
