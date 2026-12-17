/**
 * MVC Controller (Activity 5 — async/await wired to Express REST API).
 * Connects model.js to the views in public/js/views/.
 * Contains ZERO direct document/window/DOM manipulation or addEventListener calls.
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
import View from "./views/View.js";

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

const controlLoadListings = async () => {
  listingGridView.renderSpinner("Loading campus listings...");
  try {
    await model.loadListings();
    controlRenderListings();
  } catch (err) {
    filterView.renderCount(0);
    listingGridView.renderError(err.message);
  }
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

const controlDeleteListing = async (id) => {
  try {
    await model.deleteListing(id);
    View.navigateTo("./index.html");
  } catch (err) {
    detailView.renderError(err.message);
  }
};

const controlLoadDetailPage = async () => {
  detailView.renderSpinner("Loading listing details...");
  try {
    const requestedId = View.getQueryParam("id");
    const listing = await model.loadListingById(requestedId);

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
  } catch (err) {
    detailView.renderError(err.message);
  }
};

// --- Create / Edit Form Controllers ---
const controlSaveListing = async (rawPayload, editId) => {
  try {
    const saved = await model.saveListing(rawPayload, editId);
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

const controlInitFormPage = async () => {
  const editId = View.getQueryParam("id");
  let activeEditId = null;

  if (editId) {
    try {
      const existingItem = await model.loadListingById(editId);
      if (existingItem) {
        activeEditId = existingItem.id;
        itemFormView.populateForm(existingItem);
      }
    } catch (err) {
      itemFormView.renderError(err.message);
    }
  }

  itemFormView.addHandlerSubmit((payload) => controlSaveListing(payload, activeEditId));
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
const init = async () => {
  const page = View.getActivePage();

  if (page === "list") {
    filterView.addHandlerFilter(controlFilter);
    filterView.addHandlerReset(controlResetFilters);
    await controlLoadListings();
    return;
  }

  if (page === "detail") {
    detailView.addHandlerCalculatorChange(controlCalculatorChange);
    detailView.addHandlerDelete(controlDeleteListing);
    await controlLoadDetailPage();
    return;
  }

  if (page === "form") {
    await controlInitFormPage();
    return;
  }

  if (page === "auth") {
    authView.addHandlerLogin(controlLogin);
    authView.addHandlerRegister(controlRegister);
  }
};

init();
