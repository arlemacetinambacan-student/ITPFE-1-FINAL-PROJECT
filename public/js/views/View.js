/**
 * Base MVC View class (Activities 3–4).
 * Exported as a class so every view subclass extends it.
 * Subclasses provide _parentElement, _errorMessage, and _generateContent().
 */

export default class View {
  _data;
  _parentElement = null;
  _errorMessage = "Something went wrong.";

  /**
   * Returns the active page identifier declared on <body data-page="..."> (View-layer DOM read).
   */
  static getActivePage() {
    return document.body?.dataset.page ?? "";
  }

  /**
   * Reads a URL query parameter from the browser location (View-layer browser helper).
   */
  static getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  /**
   * Navigates the browser to another page URL.
   */
  static navigateTo(url) {
    window.location.assign(url);
  }

  /**
   * Updates the header auth navigation label while preserving the Lordicon element.
   */
  static renderAuthNav(user) {
    const authLink = document.querySelector('.nav-list a[href="./auth.html"]');
    if (!authLink) return;
    const labelEl = authLink.querySelector(".nav-label") ?? authLink;
    labelEl.textContent = user ? `Account (${user.fullName})` : "Log In / Register";
  }

  /**
   * Renders data into _parentElement, or delegates to renderError() if empty.
   */
  render(data) {
    if (!this._parentElement) return;
    if (!data || (Array.isArray(data) && data.length === 0)) {
      this.renderError();
      return;
    }

    this._data = data;
    const content = this._generateContent();
    this._clear();

    if (Array.isArray(content)) {
      this._parentElement.replaceChildren(...content);
    } else if (content) {
      this._parentElement.replaceChildren(content);
    }
  }

  /**
   * Atomically clears _parentElement without invoking the HTML parser.
   */
  _clear() {
    if (!this._parentElement) return;
    this._parentElement.replaceChildren();
  }

  /**
   * Shared accessible form-field error helpers (moved out of pure validation.js in Activity 4).
   */
  _setFieldError(control, errorElement, message) {
    if (errorElement) {
      errorElement.textContent = message;
    }
    if (control) {
      control.setAttribute("aria-invalid", "true");
    }
  }

  _clearFieldError(control, errorElement) {
    if (errorElement) {
      errorElement.textContent = "";
    }
    if (control) {
      control.removeAttribute("aria-invalid");
    }
  }

  /**
   * Displays an accessible error message inside _parentElement.
   */
  renderError(message = this._errorMessage) {
    if (!this._parentElement) return;
    const errorEl = document.createElement("p");
    errorEl.className = "view-error";
    errorEl.setAttribute("role", "alert");
    errorEl.textContent = message;
    this._parentElement.replaceChildren(errorEl);
  }

  /**
   * Displays an accessible loading spinner inside _parentElement.
   */
  renderSpinner(label = "Loading...") {
    if (!this._parentElement) return;
    const wrap = document.createElement("div");
    wrap.className = "spinner-wrap";
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-live", "polite");

    const ring = document.createElement("span");
    ring.className = "spinner";
    ring.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = label;

    wrap.append(ring, text);
    this._parentElement.replaceChildren(wrap);
  }
}
