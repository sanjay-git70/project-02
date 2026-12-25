/**
 * Client-side form validation rules for Lowspark.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLogin({ email, password }) {
  const errors = {};
  const cleanEmail = String(email || "").trim().toLowerCase();

  if (!cleanEmail) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_RE.test(cleanEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Enter your password.";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = {};
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();

  if (!cleanName) {
    errors.name = "Enter your full name.";
  } else if (cleanName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!cleanEmail) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_RE.test(cleanEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Create a password.";
  } else if (password.length < 6) {
    errors.password = "Use at least 6 characters.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateProfile({ name, dailyLimitMg }) {
  const errors = {};
  const cleanName = String(name || "").trim();
  const limit = Number(dailyLimitMg);

  if (!cleanName || cleanName.length < 2) {
    errors.name = "Enter a valid display name.";
  }

  if (!Number.isFinite(limit) || limit < 500 || limit > 4000) {
    errors.dailyLimitMg = "Enter a target between 500 and 4000 mg.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
