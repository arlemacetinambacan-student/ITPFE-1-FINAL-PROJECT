/**
 * Login and Registration forms with inline prevalidation and password reveal toggles (Activity 1).
 */

import {
  clearFieldError,
  setFieldError,
  validateLoginField,
  validateRegisterField,
} from "./validation.js";

const wirePasswordToggles = () => {
  const buttons = document.querySelectorAll("[data-toggle-password]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;

      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      button.setAttribute("aria-pressed", String(!showing));
    });
  });
};

const showBanner = (banner, message, isError = false) => {
  banner.hidden = false;
  banner.className = isError ? "alert alert--error" : "alert";
  banner.textContent = message;
};

const initAuthForms = () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const feedback = document.getElementById("auth-feedback");

  if (!loginForm || !registerForm || !feedback) return;

  wirePasswordToggles();

  // --- Log In Form ---
  const loginFields = {
    email: {
      control: document.getElementById("login-email"),
      error: document.getElementById("login-email-error"),
    },
    password: {
      control: document.getElementById("login-password"),
      error: document.getElementById("login-password-error"),
    },
  };

  Object.entries(loginFields).forEach(([name, { control, error }]) => {
    control.addEventListener("blur", () => {
      if (control.value !== "" || error.textContent !== "") {
        const msg = validateLoginField(name, control.value);
        msg ? setFieldError(control, error, msg) : clearFieldError(control, error);
      }
    });

    control.addEventListener("input", () => {
      if (error.textContent !== "" && validateLoginField(name, control.value) === "") {
        clearFieldError(control, error);
      }
    });
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    for (const [name, { control, error }] of Object.entries(loginFields)) {
      const msg = validateLoginField(name, control.value);
      if (msg) {
        setFieldError(control, error, msg);
        if (!firstInvalid) firstInvalid = control;
      } else {
        clearFieldError(control, error);
      }
    }

    if (firstInvalid) {
      showBanner(feedback, "Please fix the login errors highlighted below.", true);
      firstInvalid.focus();
      return;
    }

    showBanner(
      feedback,
      `Login prevalidation passed for ${loginFields.email.control.value.trim()}. Server authentication will be connected in Activity 6.`,
    );
  });

  // --- Register Form ---
  const registerFields = {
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

  const getRegisterContext = () => ({
    password: registerFields.password.control.value,
  });

  Object.entries(registerFields).forEach(([name, { control, error }]) => {
    control.addEventListener("blur", () => {
      if (control.value !== "" || error.textContent !== "") {
        const msg = validateRegisterField(name, control.value, getRegisterContext());
        msg ? setFieldError(control, error, msg) : clearFieldError(control, error);
      }
    });

    control.addEventListener("input", () => {
      if (error.textContent !== "" && validateRegisterField(name, control.value, getRegisterContext()) === "") {
        clearFieldError(control, error);
      }
    });
  });

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    for (const [name, { control, error }] of Object.entries(registerFields)) {
      const msg = validateRegisterField(name, control.value, getRegisterContext());
      if (msg) {
        setFieldError(control, error, msg);
        if (!firstInvalid) firstInvalid = control;
      } else {
        clearFieldError(control, error);
      }
    }

    if (firstInvalid) {
      showBanner(feedback, "Please fix the registration errors highlighted below.", true);
      firstInvalid.focus();
      return;
    }

    showBanner(
      feedback,
      `Registration prevalidation passed for ${registerFields.fullName.control.value.trim()}. Account persistence with bcrypt + MySQL will be added in Activity 6.`,
    );
    registerForm.reset();
  });
};

initAuthForms();
