/**
 * MVC Controller (Activity 3).
 * Connects model.js to the views in public/js/views/.
 * Contains ZERO querySelector calls, ZERO DOM manipulation, and ZERO addEventListener calls.
 */

import * as model from "./model.js";
import {
  CAMPUS_DROPOFF_FEE,
  MAX_DISCOUNT_PERCENT,
  MAX_GROUP_SIZE,
  MAX_QUANTITY,
  formatPhp,
} from "./logic.js";
import authView from "./views/AuthView.js";
import detailView from "./views/DetailView.js";
import filterView from "./views/FilterView.js";
import itemFormView from "./views/ItemFormView.js";
import listingGridView from "./views/ListingGridView.js";

const getQueryParam = (key) => new URLSearchParams(window.location.search).get(key);

const buildBreakdownResult = () => {
  try {
    return model.computeSelectedDealBreakdown();
  } catch (err) {
    return { error: err.message };
  }
};

// --- List Page Controllers ---
const controlRenderListings = () => {
  const listings = model.getFilteredListings();
  filterView.renderCount(listings.length);
  listingGridView.render(listings);
};

const controlFilter = (filters) => {
  model.setFilters(filters);
  controlRenderListings();
};

const controlResetFilters = () => {
  model.resetFilters();
  controlRenderListings();
};

// --- Detail Page Controllers ---
const controlCalculatorChange = (partialInputs) => {
  model.updateCalculator(partialInputs);
  detailView.updateBreakdown(buildBreakdownResult());
};

const controlDeleteListing = (id) => {
  try {
    model.deleteListing(id);
    window.location.assign("./index.html");
  } catch (err) {
    detailView.renderError(err.message);
  }
};

const controlLoadDetailPage = () => {
  detailView.renderSpinner("Loading listing details...");
  model.loadListings();

  const requestedId = getQueryParam("id");
  const listing = model.selectListing(requestedId);

  if (!listing) {
    detailView.renderError();
    return;
  }

  detailView.render({
    listing,
    calculator: structuredClone(model.state.calculator),
    limits: {
      maxQuantity: MAX_QUANTITY,
      maxDiscountPercent: MAX_DISCOUNT_PERCENT,
      maxGroupSize: MAX_GROUP_SIZE,
      dropoffFeeFormatted: formatPhp(CAMPUS_DROPOFF_FEE),
    },
    breakdown: buildBreakdownResult(),
  });
};

// --- Create / Edit Form Controllers ---
const controlSaveListing = (rawPayload, editId) => {
  try {
    const saved = model.saveListing(rawPayload, editId);
    const actionLabel = editId ? "Changes saved" : "Listing published";
    itemFormView.render({
      message: `${actionLabel} for "${saved.title}" (${saved.formattedPrice}, pickup ${saved.formattedPickupDate}).`,
      linkHref: `./detail.html?id=${encodeURIComponent(saved.id)}`,
      linkLabel: "View listing details",
    });

    if (!editId) {
      itemFormView.resetForm();
    }
  } catch (err) {
    itemFormView.renderError(err.message);
  }
};

// --- Auth Page Controllers ---
const controlLogin = ({ email }) => {
  authView.render({
    message: `Login prevalidation passed for ${email}. Server authentication with bcrypt + JWT will be connected in Activity 6.`,
  });
};

const controlRegister = ({ fullName }) => {
  authView.render({
    message: `Registration prevalidation passed for ${fullName}. Account persistence with MySQL + bcrypt will be added in Activity 6.`,
  });
  authView.resetRegisterForm();
};

// --- Application Bootstrap ---
const init = () => {
  const page = document.body?.dataset.page;

  if (page === "list") {
    listingGridView.renderSpinner("Loading campus listings...");
    model.loadListings();
    filterView.addHandlerFilter(controlFilter);
    filterView.addHandlerReset(controlResetFilters);
    controlRenderListings();
    return;
  }

  if (page === "detail") {
    detailView.addHandlerCalculatorChange(controlCalculatorChange);
    detailView.addHandlerDelete(controlDeleteListing);
    controlLoadDetailPage();
    return;
  }

  if (page === "form") {
    model.loadListings();
    const editId = getQueryParam("id");
    const existingItem = editId ? model.selectListing(editId) : null;
    if (existingItem) {
      itemFormView.populateForm(existingItem);
    }
    itemFormView.addHandlerSubmit((payload) =>
      controlSaveListing(payload, existingItem?.id ?? null),
    );
    return;
  }

  if (page === "auth") {
    authView.addHandlerLogin(controlLogin);
    authView.addHandlerRegister(controlRegister);
  }
};

init();
