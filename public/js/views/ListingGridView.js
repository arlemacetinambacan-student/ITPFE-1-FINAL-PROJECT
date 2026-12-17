/**
 * ListingGridView (Activity 3).
 * Extends View to render the catalog grid on public/index.html.
 * Overrides renderError() and renderSpinner() so <li> elements stay valid inside <ol>.
 */

import View from "./View.js";

class ListingGridView extends View {
  _parentElement = document.getElementById("listing-grid");
  _errorMessage =
    "No campus listings match your filter. Try clearing the search or raising the max price.";

  _generateContent() {
    return this._data.map((listing) => this._buildListingCard(listing));
  }

  _buildListingCard(listing) {
    const {
      id,
      title,
      category,
      formattedPrice,
      condition,
      pickupLocation,
      formattedPickupDate,
      pickupStatusLabel,
      image,
      imageAlt,
    } = listing;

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
    pickupEl.textContent = `Pickup: ${pickupLocation} · ${formattedPickupDate}`;

    const statusEl = document.createElement("p");
    statusEl.className = "pickup-note";
    statusEl.textContent = pickupStatusLabel;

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
  }

  /**
   * Override: inside <ol>, empty/error states must be wrapped in <li>.
   */
  renderError(message = this._errorMessage) {
    if (!this._parentElement) return;
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = message;
    this._parentElement.replaceChildren(emptyItem);
  }

  /**
   * Override: inside <ol>, loading spinner must be wrapped in <li>.
   */
  renderSpinner(label = "Loading campus listings...") {
    if (!this._parentElement) return;
    const item = document.createElement("li");
    item.className = "empty-state";
    item.setAttribute("role", "status");
    item.setAttribute("aria-live", "polite");

    const ring = document.createElement("span");
    ring.className = "spinner";
    ring.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = label;

    item.append(ring, text);
    this._parentElement.replaceChildren(item);
  }
}

export default new ListingGridView();
