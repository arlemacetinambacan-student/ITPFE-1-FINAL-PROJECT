/**
 * Client-side form prevalidation helpers (Activity 1).
 * Uses ES6+ arrow functions, destructuring, and template literals.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

export const setFieldError = (control, errorElement, message) => {
  if (errorElement) {
    errorElement.textContent = message;
  }
  if (control) {
    control.setAttribute("aria-invalid", "true");
  }
};

export const clearFieldError = (control, errorElement) => {
  if (errorElement) {
    errorElement.textContent = "";
  }
  if (control) {
    control.removeAttribute("aria-invalid");
  }
};

export const validateItemField = (name, value) => {
  const trimmed = String(value ?? "").trim();

  switch (name) {
    case "title":
      if (trimmed.length === 0) return "Enter an item title.";
      if (trimmed.length < 5) return "Item title must be at least 5 characters.";
      if (trimmed.length > 80) return "Item title must be 80 characters or fewer.";
      return "";

    case "category":
      return trimmed ? "" : "Select a listing category.";

    case "price": {
      if (trimmed === "") return "Enter a price in PHP.";
      const amount = Number(trimmed);
      if (!Number.isInteger(amount) || amount < 20 || amount > 50000) {
        return "Price must be a whole number between PHP 20 and PHP 50,000.";
      }
      return "";
    }

    case "condition":
      return trimmed ? "" : "Select the item condition.";

    case "pickupLocation":
      return trimmed ? "" : "Choose a campus pickup spot.";

    case "pickupDate":
      return trimmed ? "" : "Choose an available pickup date.";

    case "description":
      if (trimmed.length === 0) return "Write a short description of your item.";
      if (trimmed.length < 20) {
        return `Description needs at least 20 characters (${trimmed.length}/20).`;
      }
      if (trimmed.length > 500) {
        return "Description must be 500 characters or fewer.";
      }
      return "";

    default:
      return "";
  }
};

export const validateLoginField = (name, value) => {
  const trimmed = String(value ?? "").trim();

  if (name === "email") {
    if (!trimmed) return "Enter your student email address.";
    if (!EMAIL_PATTERN.test(trimmed)) return "Enter a valid email address (e.g. name@dorsu.edu.ph).";
    return "";
  }

  if (name === "password") {
    if (!value) return "Enter your password.";
    if (value.length < 8) return "Password must be at least 8 characters.";
    return "";
  }

  return "";
};

export const validateRegisterField = (name, value, { password = "" } = {}) => {
  const trimmed = String(value ?? "").trim();

  switch (name) {
    case "fullName":
      if (!trimmed) return "Enter your full name.";
      if (trimmed.length < 2) return "Full name must be at least 2 characters.";
      return "";

    case "email":
      return validateLoginField("email", value);

    case "password":
      if (!value) return "Create a password.";
      if (!PASSWORD_PATTERN.test(value)) {
        return "Password must be at least 8 characters and include at least 1 letter and 1 number.";
      }
      return "";

    case "confirmPassword":
      if (!value) return "Confirm your password.";
      if (value !== password) return "Passwords do not match.";
      return "";

    default:
      return "";
  }
};
