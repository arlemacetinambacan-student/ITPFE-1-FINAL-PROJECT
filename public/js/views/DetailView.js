/**
 * DetailView (Activity 3).
 * Extends View to render the item detail panel + interactive deal calculator on public/detail.html.
 * Supports targeted DOM updates via updateBreakdown() so calculator inputs keep focus while typing.
 */

import View from "./View.js";

class DetailView extends View {
  _parentElement = document.getElementById("item-detail");
  _breadcrumbEl = document.getElementById("breadcrumb-title");
  _errorMessage = "The listing you requested does not exist or may have been removed.";

  _createMetaItem(label, value) {
    const wrapper = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    wrapper.append(dt, dd);
    return wrapper;
  }

  _createBreakdownRow(label, value, isTotal = false) {
    const row = document.createElement("div");
    row.className = isTotal ? "calc-row calc-row--total" : "calc-row";
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("strong");
    right.textContent = value;
    row.append(left, right);
    return row;
  }

  _createNumberField(id, labelText, defaultValue, min, max) {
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
    return field;
  }

  _generateContent() {
    const { listing, calculator, limits, breakdown } = this._data;
    const {
      id,
      title,
      category,
      formattedPrice,
      condition,
      pickupLocation,
      formattedPickupDate,
      pickupStatusLabel,
      formattedPostedDate,
      sellerName,
      sellerDepartment,
      image,
      imageAlt,
      description,
    } = listing;

    document.title = `${title} | DOrSU CampusMart`;
    if (this._breadcrumbEl) this._breadcrumbEl.textContent = title;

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
      this._createMetaItem("Seller", `${sellerName} (${sellerDepartment})`),
      this._createMetaItem("Pickup Spot", pickupLocation),
      this._createMetaItem("Available Pickup", `${formattedPickupDate} (${pickupStatusLabel})`),
      this._createMetaItem("Date Posted", formattedPostedDate),
    );

    const actions = document.createElement("div");
    actions.className = "detail-actions";

    const editLink = document.createElement("a");
    editLink.className = "btn";
    editLink.href = `./item-form.html?id=${encodeURIComponent(id)}`;
    editLink.textContent = "Edit This Listing";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-secondary";
    copyBtn.dataset.action = "copy-pickup";
    copyBtn.dataset.summary = `${title} (${formattedPrice}) — Seller: ${sellerName}, Pickup: ${pickupLocation} (${formattedPickupDate})`;
    copyBtn.textContent = "Copy Pickup Info";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger";
    deleteBtn.dataset.action = "delete-listing";
    deleteBtn.dataset.id = id;
    deleteBtn.textContent = "Delete Listing";

    const backLink = document.createElement("a");
    backLink.className = "btn btn-secondary";
    backLink.href = "./index.html";
    backLink.textContent = "Back to Listings";

    actions.append(editLink, copyBtn, deleteBtn, backLink);

    const copyStatus = document.createElement("p");
    copyStatus.className = "detail-copy-status";
    copyStatus.setAttribute("aria-live", "polite");

    const actionFeedback = document.createElement("p");
    actionFeedback.className = "detail-action-error";
    actionFeedback.setAttribute("role", "alert");

    info.append(badge, heading, priceEl, descEl, metaList, actions, copyStatus, actionFeedback);
    grid.append(figure, info);

    // Calculator panel
    const calcSection = document.createElement("section");
    calcSection.className = "calculator-box";
    calcSection.setAttribute("aria-labelledby", "calc-heading");

    const calcHeading = document.createElement("h2");
    calcHeading.id = "calc-heading";
    calcHeading.textContent = "Student Deal & Group Split Calculator";

    const calcIntro = document.createElement("p");
    calcIntro.className = "muted";
    calcIntro.textContent =
      "Estimate your total in PHP with quantity, student discount, optional dorm drop-off, or shared cost with classmates.";

    const controls = document.createElement("div");
    controls.className = "calc-controls";
    controls.append(
      this._createNumberField(
        "calc-qty",
        `Quantity (1–${limits.maxQuantity})`,
        calculator.quantity,
        1,
        limits.maxQuantity,
      ),
      this._createNumberField(
        "calc-discount",
        `Negotiated discount % (0–${limits.maxDiscountPercent})`,
        calculator.discountPercent,
        0,
        limits.maxDiscountPercent,
      ),
      this._createNumberField(
        "calc-group",
        `Split with classmates (1–${limits.maxGroupSize})`,
        calculator.groupSize,
        1,
        limits.maxGroupSize,
      ),
    );

    const dropoffWrap = document.createElement("div");
    dropoffWrap.className = "calc-check";

    const dropoffInput = document.createElement("input");
    dropoffInput.type = "checkbox";
    dropoffInput.id = "calc-dropoff";
    dropoffInput.checked = calculator.includeDropoff;

    const dropoffLabel = document.createElement("label");
    dropoffLabel.htmlFor = "calc-dropoff";
    dropoffLabel.textContent = `Include campus dorm drop-off (+${limits.dropoffFeeFormatted})`;
    dropoffWrap.append(dropoffInput, dropoffLabel);

    const breakdownBox = document.createElement("div");
    breakdownBox.className = "calc-breakdown";
    breakdownBox.setAttribute("aria-live", "polite");
    this._populateBreakdownNode(breakdownBox, breakdown);

    calcSection.append(calcHeading, calcIntro, controls, dropoffWrap, breakdownBox);

    return [grid, calcSection];
  }

  _populateBreakdownNode(container, breakdown) {
    if (breakdown.error) {
      const errBox = document.createElement("p");
      errBox.className = "calc-error";
      errBox.setAttribute("role", "alert");
      errBox.textContent = breakdown.error;
      container.replaceChildren(errBox);
      return;
    }

    container.replaceChildren(
      this._createBreakdownRow("Subtotal", breakdown.subtotalFormatted),
      this._createBreakdownRow("Discount", breakdown.discountFormatted),
      this._createBreakdownRow("Dorm drop-off fee", breakdown.deliveryFormatted),
      this._createBreakdownRow("Total deal amount", breakdown.totalFormatted, true),
      this._createBreakdownRow(
        `Per person (${breakdown.groupSize} ${breakdown.groupSize === 1 ? "buyer" : "buyers"})`,
        breakdown.perPersonFormatted,
        true,
      ),
    );
  }

  /**
   * Targeted DOM update: shows an inline error (e.g. 401/403 on Delete) without wiping the item view.
   */
  renderActionError(message) {
    const slot = this._parentElement?.querySelector(".detail-action-error");
    if (!slot) {
      this.renderError(message);
      return;
    }
    slot.textContent = message;
  }

  /**
   * Targeted DOM update: replaces ONLY .calc-breakdown so calculator inputs keep focus and text.
   */
  updateBreakdown(breakdown) {
    const breakdownBox = this._parentElement?.querySelector(".calc-breakdown");
    if (!breakdownBox) return;
    this._populateBreakdownNode(breakdownBox, breakdown);
  }

  /**
   * Override: renders a clean "Not found" detail panel with a Back link.
   */
  renderError(message = this._errorMessage) {
    if (!this._parentElement) return;
    if (this._breadcrumbEl) this._breadcrumbEl.textContent = "Listing Not Found";
    document.title = "Listing Not Found | DOrSU CampusMart";

    const heading = document.createElement("h1");
    heading.id = "main-heading";
    heading.tabIndex = -1;
    heading.textContent = "Listing not found";

    const msg = document.createElement("p");
    msg.className = "lead";
    msg.textContent = message;

    const actions = document.createElement("div");
    actions.className = "detail-actions";

    const backLink = document.createElement("a");
    backLink.className = "btn";
    backLink.href = "./index.html";
    backLink.textContent = "Back to All Listings";
    actions.append(backLink);

    this._parentElement.replaceChildren(heading, msg, actions);
  }

  /**
   * Publisher–subscriber: uses event delegation on #item-detail for calculator input changes.
   */
  addHandlerCalculatorChange(handler) {
    if (!this._parentElement) return;

    const onUpdate = (event) => {
      const target = event.target;
      if (!target) return;

      if (target.id === "calc-qty") {
        const raw = target.value.trim();
        handler({ quantity: raw === "" ? Number.NaN : Number(raw) });
      } else if (target.id === "calc-discount") {
        const raw = target.value.trim();
        handler({ discountPercent: raw === "" ? Number.NaN : Number(raw) });
      } else if (target.id === "calc-group") {
        const raw = target.value.trim();
        handler({ groupSize: raw === "" ? Number.NaN : Number(raw) });
      } else if (target.id === "calc-dropoff") {
        handler({ includeDropoff: target.checked });
      }
    };

    this._parentElement.addEventListener("input", onUpdate);
    this._parentElement.addEventListener("change", onUpdate);
  }

  /**
   * Publisher–subscriber: handles Copy Pickup Info and two-step inline Delete confirmation.
   */
  addHandlerDelete(handler) {
    if (!this._parentElement) return;

    this._parentElement.addEventListener("click", async (event) => {
      const copyBtn = event.target.closest('button[data-action="copy-pickup"]');
      if (copyBtn) {
        const statusEl = this._parentElement.querySelector(".detail-copy-status");
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.summary ?? "");
          if (statusEl) statusEl.textContent = "Pickup details copied to clipboard!";
        } catch {
          if (statusEl) statusEl.textContent = copyBtn.dataset.summary ?? "";
        }
        return;
      }

      const btn = event.target.closest('button[data-action="delete-listing"]');
      if (!btn) return;

      if (btn.dataset.confirm !== "true") {
        btn.dataset.confirm = "true";
        btn.textContent = "Confirm Delete?";
        return;
      }

      handler(btn.dataset.id);
    });

    this._parentElement.addEventListener("focusout", (event) => {
      const btn = event.target.closest('button[data-action="delete-listing"]');
      if (!btn || btn.dataset.confirm !== "true") return;
      btn.dataset.confirm = "false";
      btn.textContent = "Delete Listing";
    });
  }
}

export default new DetailView();
