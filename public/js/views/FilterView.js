/**
 * FilterView (Activity 3).
 * Extends View to manage the search/category/max-price filter form and result counter.
 * Never imports model.js — communicates exclusively through addHandler... subscriptions.
 */

import View from "./View.js";

class FilterView extends View {
  _parentElement = document.getElementById("results-count");
  _errorMessage = "Unable to load filter count.";
  _form = document.getElementById("filter-form");
  _searchInput = document.getElementById("search-input");
  _categorySelect = document.getElementById("category-filter");
  _maxPriceInput = document.getElementById("max-price");
  _resetBtn = document.getElementById("reset-filters");
  _statusEl = document.getElementById("list-status");

  _generateContent() {
    const count = this._data.count;
    const label = `${count} ${count === 1 ? "listing" : "listings"} available`;
    if (this._statusEl) {
      this._statusEl.textContent = label;
    }
    return document.createTextNode(label);
  }

  /**
   * Targeted update of only the result count text so filter inputs retain focus & cursor position.
   */
  renderCount(count) {
    this.render({ count });
  }

  _readFilters() {
    return {
      query: this._searchInput?.value ?? "",
      category: this._categorySelect?.value ?? "all",
      maxPrice: this._maxPriceInput?.value ?? "",
    };
  }

  addHandlerFilter(handler) {
    if (!this._form) return;

    this._form.addEventListener("submit", (event) => {
      event.preventDefault();
      handler(this._readFilters());
    });

    this._searchInput?.addEventListener("input", () => handler(this._readFilters()));
    this._categorySelect?.addEventListener("change", () => handler(this._readFilters()));
    this._maxPriceInput?.addEventListener("input", () => handler(this._readFilters()));
  }

  addHandlerReset(handler) {
    if (!this._resetBtn || !this._form) return;

    this._resetBtn.addEventListener("click", () => {
      this._form.reset();
      handler();
      this._searchInput?.focus();
    });
  }
}

export default new FilterView();
