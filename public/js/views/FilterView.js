/**
 * FilterView (Activities 3–6).
 * Extends View to manage quick category pills, search/category/max-price filters,
 * result counter, and pagination buttons without importing model.js.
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
  _pillsContainer = document.getElementById("category-pills");
  _paginationBar = document.getElementById("pagination-bar");
  _paginationInfo = document.getElementById("pagination-info");
  _prevBtn = document.getElementById("prev-page-btn");
  _nextBtn = document.getElementById("next-page-btn");

  _generateContent() {
    const count = this._data.count;
    const label = `${count} ${count === 1 ? "listing" : "listings"} available`;
    if (this._statusEl) {
      this._statusEl.textContent = label;
    }
    return document.createTextNode(label);
  }

  /**
   * Targeted update of only the result count text so filter inputs keep focus.
   */
  renderCount(count) {
    this.render({ count });
  }

  /**
   * Syncs active aria-pressed state across quick category pill buttons.
   */
  syncCategoryPills(activeCategory) {
    if (!this._pillsContainer) return;
    this._pillsContainer.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.category === activeCategory));
    });
  }

  /**
   * Updates pagination controls cleanly without affecting filter inputs.
   */
  renderPagination({ page, totalPages }) {
    if (!this._paginationBar || !this._paginationInfo || !this._prevBtn || !this._nextBtn) {
      return;
    }

    if (totalPages <= 1) {
      this._paginationBar.hidden = true;
      return;
    }

    this._paginationBar.hidden = false;
    this._paginationInfo.textContent = `Page ${page} of ${totalPages}`;
    this._prevBtn.disabled = page <= 1;
    this._nextBtn.disabled = page >= totalPages;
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

    this._categorySelect?.addEventListener("change", () => {
      this.syncCategoryPills(this._categorySelect.value);
      handler(this._readFilters());
    });

    this._maxPriceInput?.addEventListener("input", () => handler(this._readFilters()));

    this._pillsContainer?.addEventListener("click", (event) => {
      const pill = event.target.closest(".pill-btn");
      if (!pill) return;

      const selectedCategory = pill.dataset.category ?? "all";
      if (this._categorySelect) {
        this._categorySelect.value = selectedCategory;
      }
      this.syncCategoryPills(selectedCategory);
      handler(this._readFilters());
    });
  }

  addHandlerReset(handler) {
    if (!this._resetBtn || !this._form) return;

    this._resetBtn.addEventListener("click", () => {
      this._form.reset();
      this.syncCategoryPills("all");
      handler();
      this._searchInput?.focus();
    });
  }

  addHandlerPageChange(handler) {
    this._prevBtn?.addEventListener("click", () => handler(-1));
    this._nextBtn?.addEventListener("click", () => handler(1));
  }
}

export default new FilterView();
