/**
 * AuthView (Activity 3).
 * Extends View to manage the Login and Registration forms on public/auth.html.
 * Handles password reveal toggles, inline validation, and targeted banner updates.
 */

import View from "./View.js";
import { validateLoginField, validateRegisterField } from "../validation.js";

class AuthView extends View {
  _parentElement = document.getElementById("auth-feedback");
  _errorMessage = "Please fix the errors highlighted below.";
  _loginForm = document.getElementById("login-form");
  _registerForm = document.getElementById("register-form");
  _sessionPanel = document.getElementById("session-panel");

  constructor() {
    super();
    this._loginFields = {
      email: {
        control: document.getElementById("login-email"),
        error: document.getElementById("login-email-error"),
      },
      password: {
        control: document.getElementById("login-password"),
        error: document.getElementById("login-password-error"),
      },
    };

    this._registerFields = {
      fullName: {
        control: document.getElementById("reg-name"),
        error: document.getElementById("reg-name-error"),
      },
      email: {
        control: document.getElementById("reg-email"),
        error: document.getElementById("reg-email-error"),
      },
      password: {
        control: document.getElementById("reg-password"),
        error: document.getElementById("reg-password-error"),
      },
      confirmPassword: {
        control: document.getElementById("reg-confirm"),
        error: document.getElementById("reg-confirm-error"),
      },
    };

    this._bindPasswordToggles();
    this._bindInlineValidation();
  }

  _bindPasswordToggles() {
    const forms = [this._loginForm, this._registerForm].filter(Boolean);
    forms.forEach((form) => {
      form.querySelectorAll("[data-toggle-password]").forEach((button) => {
        button.addEventListener("click", () => {
          const input = form.querySelector(`#${CSS.escape(button.dataset.togglePassword)}`);
          if (!input) return;

          const showing = input.type === "text";
          input.type = showing ? "password" : "text";
          button.setAttribute("aria-pressed", String(!showing));
        });
      });
    });
  }

  _getRegisterContext() {
    return {
      password: this._registerFields.password.control?.value ?? "",
    };
  }

  _bindInlineValidation() {
    if (this._loginForm) {
      Object.entries(this._loginFields).forEach(([name, { control, error }]) => {
        if (!control) return;
        control.addEventListener("blur", () => {
          if (control.value !== "" || error?.textContent !== "") {
            const msg = validateLoginField(name, control.value);
            msg
              ? this._setFieldError(control, error, msg)
              : this._clearFieldError(control, error);
          }
        });
        control.addEventListener("input", () => {
          if (error?.textContent !== "" && validateLoginField(name, control.value) === "") {
            this._clearFieldError(control, error);
          }
        });
      });
    }

    if (this._registerForm) {
      Object.entries(this._registerFields).forEach(([name, { control, error }]) => {
        if (!control) return;
        control.addEventListener("blur", () => {
          if (control.value !== "" || error?.textContent !== "") {
            const msg = validateRegisterField(name, control.value, this._getRegisterContext());
            msg
              ? this._setFieldError(control, error, msg)
              : this._clearFieldError(control, error);
          }
        });
        control.addEventListener("input", () => {
          if (
            error?.textContent !== "" &&
            validateRegisterField(name, control.value, this._getRegisterContext()) === ""
          ) {
            this._clearFieldError(control, error);
          }
        });
      });
    }
  }

  _generateContent() {
    this._parentElement.hidden = false;
    this._parentElement.className = "alert";
    return document.createTextNode(this._data.message);
  }

  renderError(message = this._errorMessage) {
    if (!this._parentElement) return;
    this._parentElement.hidden = false;
    this._parentElement.className = "alert alert--error";
    this._parentElement.textContent = message;
  }

  resetRegisterForm() {
    this._registerForm?.reset();
  }

  resetLoginForm() {
    this._loginForm?.reset();
  }

  /**
   * Renders the active signed-in session card with a Log Out button (targeted update).
   */
  renderSession(user) {
    if (!this._sessionPanel) return;

    if (!user) {
      this._sessionPanel.hidden = true;
      this._sessionPanel.replaceChildren();
      return;
    }

    const heading = document.createElement("h2");
    heading.textContent = `Signed in as ${user.fullName}`;

    const info = document.createElement("p");
    info.className = "muted";
    info.textContent = `${user.email} · ${user.department} (${user.role})`;

    const actions = document.createElement("div");
    actions.className = "detail-actions";

    const postLink = document.createElement("a");
    postLink.className = "btn";
    postLink.href = "./item-form.html";
    postLink.textContent = "Post a Listing";

    const logoutBtn = document.createElement("button");
    logoutBtn.type = "button";
    logoutBtn.className = "btn btn-secondary";
    logoutBtn.dataset.action = "logout";
    logoutBtn.textContent = "Log Out";

    actions.append(postLink, logoutBtn);
    this._sessionPanel.hidden = false;
    this._sessionPanel.replaceChildren(heading, info, actions);
  }

  addHandlerLogout(handler) {
    if (!this._sessionPanel) return;

    this._sessionPanel.addEventListener("click", (event) => {
      const btn = event.target.closest('button[data-action="logout"]');
      if (!btn) return;
      handler();
    });
  }

  addHandlerLogin(handler) {
    if (!this._loginForm) return;

    this._loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      for (const [name, { control, error }] of Object.entries(this._loginFields)) {
        const msg = validateLoginField(name, control.value);
        if (msg) {
          this._setFieldError(control, error, msg);
          if (!firstInvalid) firstInvalid = control;
        } else {
          this._clearFieldError(control, error);
        }
      }

      if (firstInvalid) {
        this.renderError("Please fix the login errors highlighted below.");
        firstInvalid.focus();
        return;
      }

      handler({
        email: this._loginFields.email.control.value.trim(),
        password: this._loginFields.password.control.value,
      });
    });
  }

  addHandlerRegister(handler) {
    if (!this._registerForm) return;

    this._registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      for (const [name, { control, error }] of Object.entries(this._registerFields)) {
        const msg = validateRegisterField(name, control.value, this._getRegisterContext());
        if (msg) {
          this._setFieldError(control, error, msg);
          if (!firstInvalid) firstInvalid = control;
        } else {
          this._clearFieldError(control, error);
        }
      }

      if (firstInvalid) {
        this.renderError("Please fix the registration errors highlighted below.");
        firstInvalid.focus();
        return;
      }

      handler({
        fullName: this._registerFields.fullName.control.value.trim(),
        email: this._registerFields.email.control.value.trim(),
        password: this._registerFields.password.control.value,
      });
    });
  }
}

export default new AuthView();
