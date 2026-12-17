/**
 * MVC Controller (Activity 6 — connected to MySQL Express API + JWT Auth).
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
  const { items, totalCount, page, totalPages } = model.getPaginatedListings();
  filterView.renderCount(totalCount);
  filterView.renderPagination({ page, totalPages });
  listingGridView.render(items);
};

const controlPageChange = (delta) => {
  model.setPage(delta);
  controlRenderListings();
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
    detailView.renderActionError(err.message);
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
  if (!model.getCurrentUser()) {
    itemFormView.renderError(
      "Sign in on the Log In / Register page before creating or editing a listing.",
    );
  }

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
const controlLogin = async ({ email, password }) => {
  try {
    const user = await model.loginUser({ email, password });
    View.renderAuthNav(user);
    authView.renderSession(user);
    authView.resetLoginForm();
    authView.render({
      message: `Welcome back, ${user.fullName}! You can now post, edit, and delete your own listings.`,
    });
  } catch (err) {
    authView.renderError(err.message);
  }
};

const controlRegister = async ({ fullName, email, password }) => {
  try {
    const user = await model.registerUser({ fullName, email, password });
    View.renderAuthNav(user);
    authView.renderSession(user);
    authView.resetRegisterForm();
    authView.render({
      message: `Account created for ${user.fullName}! You are now signed in.`,
    });
  } catch (err) {
    authView.renderError(err.message);
  }
};

const controlLogout = () => {
  model.logoutUser();
  View.renderAuthNav(null);
  authView.renderSession(null);
  authView.render({
    message: "You have been logged out.",
  });
};

// --- Application Bootstrap ---
const init = async () => {
  const currentUser = model.getCurrentUser();
  View.renderAuthNav(currentUser);

  const page = View.getActivePage();

  if (page === "list") {
    filterView.addHandlerFilter(controlFilter);
    filterView.addHandlerReset(controlResetFilters);
    filterView.addHandlerPageChange(controlPageChange);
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
    authView.renderSession(currentUser);
    authView.addHandlerLogin(controlLogin);
    authView.addHandlerRegister(controlRegister);
    authView.addHandlerLogout(controlLogout);
  }
};

init();
