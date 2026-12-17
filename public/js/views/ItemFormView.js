/**
 * ItemFormView (Activity 3).
 * Extends View to manage the Create / Edit Listing form on public/item-form.html.
 * Handles inline prevalidation UX and targeted feedback updates without wiping form input state.
 */

import View from "./View.js";
import { validateItemField } from "../validation.js";

class ItemFormView extends View {
  _parentElement = document.getElementById("form-feedback");
  _errorMessage = "Please fix the highlighted fields before submitting.";
  _form = document.getElementById("item-form");
  _heading = document.getElementById("main-heading");
  _subtitle = document.getElementById("form-subtitle");
  _submitBtn = document.getElementById("submit-item-btn");

  constructor() {
    super();
    this._fieldMap = {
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
    this._conditionRadios = this._form
      ? [...this._form.querySelectorAll('input[name="condition"]')]
      : [];
    this._conditionError = document.getElementById("condition-error");
    this._uploadDropzone = document.getElementById("upload-dropzone");
    this._imageFileInput = document.getElementById("item-image-file");
    this._imageError = document.getElementById("image-error");
    this._imagePreviewWrap = document.getElementById("image-preview-wrap");
    this._imagePreview = document.getElementById("image-preview");
    this._imageFileName = document.getElementById("image-file-name");
    this._imageFileMeta = document.getElementById("image-file-meta");
    this._clearImageBtn = document.getElementById("clear-image-btn");
    this._pendingImageDataUrl = null;
    this._existingImageUrl = null;

    this._bindInlineValidation();
    this._bindImageUpload();
  }

  _handleSelectedFile(file) {
    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
    const MAX_BYTES = 4 * 1024 * 1024;

    if (!file) {
      this._pendingImageDataUrl = null;
      this._clearFieldError(this._imageFileInput, this._imageError);
      if (!this._existingImageUrl && this._imagePreviewWrap) {
        this._imagePreviewWrap.hidden = true;
      }
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      this._pendingImageDataUrl = null;
      if (this._imageFileInput) this._imageFileInput.value = "";
      this._setFieldError(
        this._imageFileInput,
        this._imageError,
        "Only JPG, PNG, or WebP images are supported.",
      );
      return;
    }

    if (file.size > MAX_BYTES) {
      this._pendingImageDataUrl = null;
      if (this._imageFileInput) this._imageFileInput.value = "";
      this._setFieldError(
        this._imageFileInput,
        this._imageError,
        "Photo must be 4 MB or smaller.",
      );
      return;
    }

    this._clearFieldError(this._imageFileInput, this._imageError);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      this._pendingImageDataUrl = String(reader.result ?? "");
      if (this._imagePreview && this._imagePreviewWrap) {
        this._imagePreview.src = this._pendingImageDataUrl;
        if (this._imageFileName) this._imageFileName.textContent = file.name;
        if (this._imageFileMeta) this._imageFileMeta.textContent = `${sizeKb} KB · Ready to upload`;
        this._imagePreviewWrap.hidden = false;
      }
    });
    reader.readAsDataURL(file);
  }

  _bindImageUpload() {
    if (!this._imageFileInput) return;

    this._imageFileInput.addEventListener("change", () => {
      this._handleSelectedFile(this._imageFileInput.files?.[0] ?? null);
    });

    if (this._uploadDropzone) {
      ["dragenter", "dragover"].forEach((evt) => {
        this._uploadDropzone.addEventListener(evt, (event) => {
          event.preventDefault();
          this._uploadDropzone.dataset.dragging = "true";
        });
      });

      ["dragleave", "drop"].forEach((evt) => {
        this._uploadDropzone.addEventListener(evt, (event) => {
          event.preventDefault();
          delete this._uploadDropzone.dataset.dragging;
        });
      });

      this._uploadDropzone.addEventListener("drop", (event) => {
        const droppedFile = event.dataTransfer?.files?.[0] ?? null;
        if (droppedFile) this._handleSelectedFile(droppedFile);
      });
    }

    this._clearImageBtn?.addEventListener("click", () => {
      this._pendingImageDataUrl = null;
      this._existingImageUrl = null;
      if (this._imageFileInput) this._imageFileInput.value = "";
      if (this._imagePreviewWrap) this._imagePreviewWrap.hidden = true;
      if (this._imagePreview) this._imagePreview.removeAttribute("src");
      this._clearFieldError(this._imageFileInput, this._imageError);
    });
  }

  _getSelectedCondition() {
    return this._conditionRadios.find((radio) => radio.checked)?.value ?? "";
  }

  _validateSingle(fieldName) {
    const { control, error } = this._fieldMap[fieldName];
    if (!control) return true;

    const message = validateItemField(fieldName, control.value);
    if (message) {
      this._setFieldError(control, error, message);
      return false;
    }
    this._clearFieldError(control, error);
    return true;
  }

  _validateCondition() {
    if (!this._conditionError) return true;
    const message = validateItemField("condition", this._getSelectedCondition());
    if (message) {
      this._conditionError.textContent = message;
      return false;
    }
    this._conditionError.textContent = "";
    return true;
  }

  _bindInlineValidation() {
    if (!this._form) return;

    Object.entries(this._fieldMap).forEach(([name, { control, error }]) => {
      if (!control) return;
      control.addEventListener("blur", () => {
        if (control.value.trim() !== "" || error?.textContent !== "") {
          this._validateSingle(name);
        }
      });

      control.addEventListener("input", () => {
        if (error?.textContent !== "" && validateItemField(name, control.value) === "") {
          this._clearFieldError(control, error);
        }
      });
    });

    this._conditionRadios.forEach((radio) => {
      radio.addEventListener("change", () => {
        if (this._conditionError) this._conditionError.textContent = "";
      });
    });
  }

  /**
   * Populates the form fields when editing an existing listing.
   */
  populateForm(listing) {
    if (!this._form || !listing) return;

    document.title = `Edit ${listing.title} | DOrSU CampusMart`;
    if (this._heading) this._heading.textContent = "Edit Campus Listing";
    if (this._subtitle) {
      this._subtitle.textContent = `Updating "${listing.title}". Review changes before saving.`;
    }
    if (this._submitBtn) this._submitBtn.textContent = "Save Changes";

    this._fieldMap.title.control.value = listing.title;
    this._fieldMap.category.control.value = listing.category;
    this._fieldMap.price.control.value = String(listing.price);
    this._fieldMap.pickupLocation.control.value = listing.pickupLocation;
    this._fieldMap.pickupDate.control.value = listing.pickupDate;
    this._fieldMap.description.control.value = listing.description;
    if (listing.image && this._imagePreview && this._imagePreviewWrap) {
      this._existingImageUrl = listing.image;
      this._imagePreview.src = listing.image;
      if (this._imageFileName) this._imageFileName.textContent = "Current listing photo";
      if (this._imageFileMeta) this._imageFileMeta.textContent = "Upload a new photo to replace it";
      this._imagePreviewWrap.hidden = false;
    }

    const matchingRadio = this._conditionRadios.find((r) => r.value === listing.condition);
    if (matchingRadio) matchingRadio.checked = true;
  }

  /**
   * Targeted feedback update (does not re-render or reset form fields on error).
   */
  _generateContent() {
    const { message, linkHref, linkLabel } = this._data;
    this._parentElement.hidden = false;
    this._parentElement.className = "alert";

    const nodes = [document.createTextNode(message)];
    if (linkHref && linkLabel) {
      const link = document.createElement("a");
      link.href = linkHref;
      link.textContent = linkLabel;
      nodes.push(document.createTextNode(" "), link);
    }
    return nodes;
  }

  renderError(message = this._errorMessage) {
    if (!this._parentElement) return;
    this._parentElement.hidden = false;
    this._parentElement.className = "alert alert--error";
    this._parentElement.textContent = message;
  }

  resetForm() {
    this._form?.reset();
    this._pendingImageDataUrl = null;
    this._existingImageUrl = null;
    if (this._imagePreviewWrap) this._imagePreviewWrap.hidden = true;
    if (this._imagePreview) this._imagePreview.removeAttribute("src");
  }

  /**
   * Publisher–subscriber: validates inputs and passes normalized form data to the controller.
   */
  addHandlerSubmit(handler) {
    if (!this._form) return;

    this._form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalidControl = null;

      for (const [name, { control }] of Object.entries(this._fieldMap)) {
        const ok = this._validateSingle(name);
        if (!ok && !firstInvalidControl) firstInvalidControl = control;
      }

      const conditionOk = this._validateCondition();
      if (!conditionOk && !firstInvalidControl) {
        firstInvalidControl = this._conditionRadios[0];
      }

      if (firstInvalidControl) {
        this.renderError(this._errorMessage);
        firstInvalidControl.focus();
        return;
      }

      handler({
        title: this._fieldMap.title.control.value,
        category: this._fieldMap.category.control.value,
        price: this._fieldMap.price.control.value,
        condition: this._getSelectedCondition(),
        pickupLocation: this._fieldMap.pickupLocation.control.value,
        pickupDate: this._fieldMap.pickupDate.control.value,
        image: this._existingImageUrl ?? "./assets/images/item-textbook.webp",
        imageDataUrl: this._pendingImageDataUrl,
        description: this._fieldMap.description.control.value,
      });
    });
  }
}

export default new ItemFormView();
