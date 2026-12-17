/**
 * Listings catalog page controller (Activities 1–2).
 * Uses pure formatters from logic.js inside try/catch for safe PHP and date rendering.
 */

import { loadListings } from "./data.js";
import { computePickupStatus, formatCampusDate, formatPhp } from "./logic.js";

const buildListingCard = (listing) => {
  const { id, title, category, price, condition, pickupLocation, pickupDate, image, imageAlt } =
    listing;

  let formattedPrice = "Invalid price";
  let formattedPickup = pickupDate;
  let pickupBadge = "";

  try {
    formattedPrice = formatPhp(Number(price));
    formattedPickup = formatCampusDate(pickupDate);
    pickupBadge = computePickupStatus(pickupDate).label;
  } catch (err) {
    pickupBadge = err.message;
  }

  const listItem = document.createElement("li");
  listItem.className = "item-card";

  const mediaWrap = document.createElement("div");
  mediaWrap.className = "item-card__media";

  const img = document.createElement("img");
  img.src = image;
  img.alt = imageAlt;
  img.width = 640;
  img.height = 420;
  img.loading = "lazy";
  mediaWrap.append(img);

  const body = document.createElement("div");
  body.className = "item-card__body";

  const topRow = document.createElement("div");
  topRow.className = "item-card__top";

  const categoryBadge = document.createElement("span");
  categoryBadge.className = "badge";
  categoryBadge.textContent = category;

  const conditionText = document.createElement("span");
  conditionText.className = "muted";
  conditionText.textContent = condition;

  topRow.append(categoryBadge, conditionText);

  const heading = document.createElement("h3");
  heading.textContent = title;

  const priceEl = document.createElement("p");
  priceEl.className = "price";
  priceEl.textContent = formattedPrice;

  const pickupEl = document.createElement("p");
  pickupEl.className = "muted";
  pickupEl.textContent = `Pickup: ${pickupLocation} · ${formattedPickup}`;

  const statusEl = document.createElement("p");
  statusEl.className = "pickup-note";
  statusEl.textContent = pickupBadge;

  const actions = document.createElement("div");
  actions.className = "item-card__actions";

  const viewLink = document.createElement("a");
  viewLink.className = "btn";
  viewLink.href = `./detail.html?id=${encodeURIComponent(id)}`;
  viewLink.textContent = "View Details";

  const editLink = document.createElement("a");
  editLink.className = "btn btn-secondary";
  editLink.href = `./item-form.html?id=${encodeURIComponent(id)}`;
  editLink.textContent = "Edit";

  actions.append(viewLink, editLink);
  body.append(topRow, heading, priceEl, pickupEl, statusEl, actions);
  listItem.append(mediaWrap, body);

  return listItem;
};

const initListingsPage = () => {
  const grid = document.getElementById("listing-grid");
  const countEl = document.getElementById("results-count");
  const statusEl = document.getElementById("list-status");
  const form = document.getElementById("filter-form");
  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-filter");
  const maxPriceInput = document.getElementById("max-price");
  const resetBtn = document.getElementById("reset-filters");

  if (!grid || !countEl || !form) return;

  const allListings = loadListings();

  const render = (items) => {
    const label = `${items.length} ${items.length === 1 ? "listing" : "listings"} available`;
    countEl.textContent = label;
    if (statusEl) statusEl.textContent = label;

    if (items.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      empty.textContent =
        "No campus listings match your filter. Try clearing the search or raising the max price.";
      grid.replaceChildren(empty);
      return;
    }

    const cards = items.map(buildListingCard);
    grid.replaceChildren(...cards);
  };

  const applyFilters = () => {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const maxPrice = maxPriceInput.value.trim();

    const filtered = allListings.filter(
      ({ title, sellerName, pickupLocation, category: itemCat, price }) => {
        const matchesQuery =
          query === "" ||
          title.toLowerCase().includes(query) ||
          sellerName.toLowerCase().includes(query) ||
          pickupLocation.toLowerCase().includes(query);

        const matchesCategory = category === "all" || itemCat === category;
        const matchesPrice = maxPrice === "" || price <= Number(maxPrice);

        return matchesQuery && matchesCategory && matchesPrice;
      },
    );

    render(filtered);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
  maxPriceInput.addEventListener("input", applyFilters);

  resetBtn.addEventListener("click", () => {
    form.reset();
    render(allListings);
    searchInput.focus();
  });

  render(allListings);
};

initListingsPage();
