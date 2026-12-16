/**
 * Create / Edit Listing form controller with inline prevalidation (Activity 1).
 * Validates on blur (once touched), clears errors on input, and focuses the first invalid field on submit.
 */

import { findListingById, saveListing } from "./data.js";
import { clearFieldError, setFieldError, validateItemField } from "./validation.js";

const initItemForm = () => {
  const form = document.getElementById("item-form");
  const heading = document.getElementById("main-heading");
  const subtitle = document.getElementById("form-subtitle");
  const submitBtn = document.getElementById("submit-item-btn");
  const feedback = document.getElementById("form-feedback");

  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const editId = params.get("id");
  const existingItem = editId ? findListingById(editId) : null;

  const fieldMap = {
    title: {
      control: document.getElementById("item-title"),
      error: document.getElementById("title-error"),
    },
    category: {
      control: document.getElementById("item-category"),
      error: document.getElementById("category-error"),
    },
    price: {
      control: document.getElementById("item-price"),
      error: document.getElementById("price-error"),
    },
    pickupLocation: {
      control: document.getElementById("pickup-location"),
      error: document.getElementById("pickup-location-error"),
    },
    pickupDate: {
      control: document.getElementById("pickup-date"),
      error: document.getElementById("pickup-date-error"),
    },
    description: {
      control: document.getElementById("item-description"),
      error: document.getElementById("desc-error"),
    },
  };

  const conditionRadios = [...form.querySelectorAll('input[name="condition"]')];
  const conditionError = document.getElementById("condition-error");
  const imageSelect = document.getElementById("item-image");

  if (existingItem) {
    document.title = `Edit ${existingItem.title} | DOrSU CampusMart`;
    heading.textContent = "Edit Campus Listing";
    subtitle.textContent = `Updating "${existingItem.title}". Review changes before saving.`;
    submitBtn.textContent = "Save Changes";

    fieldMap.title.control.value = existingItem.title;
    fieldMap.category.control.value = existingItem.category;
    fieldMap.price.control.value = String(existingItem.price);
    fieldMap.pickupLocation.control.value = existingItem.pickupLocation;
    fieldMap.pickupDate.control.value = existingItem.pickupDate;
    fieldMap.description.control.value = existingItem.description;
    imageSelect.value = existingItem.image;

    const matchingRadio = conditionRadios.find((radio) => radio.value === existingItem.condition);
    if (matchingRadio) matchingRadio.checked = true;
  }

  const getSelectedCondition = () =>
    conditionRadios.find((radio) => radio.checked)?.value ?? "";

  const validateSingle = (fieldName) => {
    const { control, error } = fieldMap[fieldName];
    const message = validateItemField(fieldName, control.value);
    if (message) {
      setFieldError(control, error, message);
      return false;
    }
    clearFieldError(control, error);
    return true;
  };

  const validateCondition = () => {
    const message = validateItemField("condition", getSelectedCondition());
    if (message) {
      conditionError.textContent = message;
      return false;
    }
    conditionError.textContent = "";
    return true;
  };

  // Validate on blur after user interaction; clear error on input once valid
  Object.entries(fieldMap).forEach(([name, { control, error }]) => {
    control.addEventListener("blur", () => {
      if (control.value.trim() !== "" || error.textContent !== "") {
        validateSingle(name);
      }
    });

    control.addEventListener("input", () => {
      if (error.textContent !== "" && validateItemField(name, control.value) === "") {
        clearFieldError(control, error);
      }
    });
  });

  conditionRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      conditionError.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidControl = null;

    for (const [name, { control }] of Object.entries(fieldMap)) {
      const ok = validateSingle(name);
      if (!ok && !firstInvalidControl) {
        firstInvalidControl = control;
      }
    }

    const conditionOk = validateCondition();
    if (!conditionOk && !firstInvalidControl) {
      firstInvalidControl = conditionRadios[0];
    }

    if (firstInvalidControl) {
      feedback.hidden = false;
      feedback.className = "alert alert--error";
      feedback.textContent = "Please fix the highlighted fields before submitting.";
      firstInvalidControl.focus();
      return;
    }

    const saved = saveListing({
      id: existingItem?.id,
      title: fieldMap.title.control.value.trim(),
      category: fieldMap.category.control.value,
      price: Number(fieldMap.price.control.value),
      condition: getSelectedCondition(),
      pickupLocation: fieldMap.pickupLocation.control.value,
      pickupDate: fieldMap.pickupDate.control.value,
      image: imageSelect.value,
      description: fieldMap.description.control.value.trim(),
    });

    feedback.hidden = false;
    feedback.className = "alert";

    const viewLink = document.createElement("a");
    viewLink.href = `./detail.html?id=${encodeURIComponent(saved.id)}`;
    viewLink.textContent = "View listing details";

    feedback.replaceChildren(
      `${existingItem ? "Changes saved" : "Listing published"} for "${saved.title}". `,
      viewLink,
    );
    feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });

    if (!existingItem) {
      form.reset();
    }
  });
};

initItemForm();
