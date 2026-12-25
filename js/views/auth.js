/**
 * Login and Signup views with inline validation and LocalStorage demo auth.
 */

import { loginUser, signupUser } from "../auth.js";
import { DEMO_USER_EMAIL, DEMO_USER_PASS } from "../storage.js";
import { esc } from "../ui/components.js";
import { icon } from "../ui/icons.js";
import { validateLogin, validateSignup } from "../validation.js";

function renderAuthTop(onBack) {
  return `
    <div class="auth-top">
      <button type="button" class="icon-btn" id="auth-back-btn" aria-label="Back to welcome">
        ${icon("back")}
      </button>
      <div class="splash-brand">
        <div class="brand-mark">${icon("spark")}</div>
        <span class="brand-wordmark">Lowspark</span>
      </div>
      <div style="width: 44px;" aria-hidden="true"></div>
    </div>
  `;
}

function wirePasswordToggles(root) {
  root.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-toggle-pw");
      const input = root.querySelector(`#${targetId}`);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = icon(show ? "eyeOff" : "eye");
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });
}

export function renderLogin(root, { onSuccess, onGoSignup, onBack }) {
  root.innerHTML = `
    <main class="auth-screen view-enter">
      <div class="auth-inner">
        ${renderAuthTop(onBack)}

        <header class="auth-header">
          <h1 class="auth-title">Welcome back</h1>
          <p class="auth-subtitle">Sign in to view your saved meals and daily sodium tracker.</p>
        </header>

        <section class="auth-card">
          <div id="login-alert" hidden></div>

          <form id="login-form" class="form-stack" novalidate>
            <div class="field">
              <label class="field-label" for="login-email">Email</label>
              <input
                id="login-email"
                name="email"
                type="email"
                class="field-input"
                placeholder="you@example.com"
                autocomplete="email"
                required
              />
              <span class="field-error" id="login-email-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="login-password">Password</label>
              <div class="field-input-wrap">
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  class="field-input has-trailing"
                  placeholder="At least 6 characters"
                  autocomplete="current-password"
                  required
                />
                <button
                  type="button"
                  class="field-trailing-btn"
                  data-toggle-pw="login-password"
                  aria-label="Show password"
                >
                  ${icon("eye")}
                </button>
              </div>
              <span class="field-error" id="login-password-err"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="login-submit-btn">
              Sign in
            </button>
          </form>

          <div class="demo-box">
            <div class="demo-meta">
              Demo account: <strong class="mono">${esc(DEMO_USER_EMAIL)}</strong> / <strong class="mono">${esc(DEMO_USER_PASS)}</strong>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-full" id="fill-demo-btn">
              Use demo credentials
            </button>
          </div>
        </section>

        <p class="auth-footer">
          New to Lowspark?
          <button type="button" class="text-link" id="goto-signup-btn">Create an account</button>
        </p>
      </div>
    </main>
  `;

  root.querySelector("#auth-back-btn")?.addEventListener("click", onBack);
  root.querySelector("#goto-signup-btn")?.addEventListener("click", onGoSignup);
  wirePasswordToggles(root);

  const form = root.querySelector("#login-form");
  const alertBox = root.querySelector("#login-alert");
  const emailInput = root.querySelector("#login-email");
  const pwInput = root.querySelector("#login-password");
  const emailErr = root.querySelector("#login-email-err");
  const pwErr = root.querySelector("#login-password-err");

  function clearErrors() {
    alertBox.hidden = true;
    alertBox.innerHTML = "";
    emailErr.textContent = "";
    pwErr.textContent = "";
    emailInput.classList.remove("is-invalid");
    pwInput.classList.remove("is-invalid");
  }

  root.querySelector("#fill-demo-btn")?.addEventListener("click", () => {
    clearErrors();
    emailInput.value = DEMO_USER_EMAIL;
    pwInput.value = DEMO_USER_PASS;
    emailInput.focus();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const payload = { email: emailInput.value, password: pwInput.value };
    const result = validateLogin(payload);
    if (!result.valid) {
      if (result.errors.email) {
        emailErr.textContent = result.errors.email;
        emailInput.classList.add("is-invalid");
      }
      if (result.errors.password) {
        pwErr.textContent = result.errors.password;
        pwInput.classList.add("is-invalid");
      }
      return;
    }

    const btn = root.querySelector("#login-submit-btn");
    btn.disabled = true;
    btn.textContent = "Signing in...";

    window.setTimeout(() => {
      const authRes = loginUser(payload);
      if (!authRes.ok) {
        btn.disabled = false;
        btn.textContent = "Sign in";
        alertBox.hidden = false;
        alertBox.className = "alert-box alert-error";
        alertBox.setAttribute("role", "alert");
        alertBox.style.marginBottom = "16px";
        alertBox.innerHTML = `${icon("alert")}<span>${esc(authRes.error)}</span>`;
        return;
      }
      onSuccess(authRes.user);
    }, 260);
  });
}

export function renderSignup(root, { onSuccess, onGoLogin, onBack }) {
  let selectedLimit = 1500;

  root.innerHTML = `
    <main class="auth-screen view-enter">
      <div class="auth-inner">
        ${renderAuthTop(onBack)}

        <header class="auth-header">
          <h1 class="auth-title">Create your kitchen profile</h1>
          <p class="auth-subtitle">Saved locally on your device. No backend account needed.</p>
        </header>

        <section class="auth-card">
          <div id="signup-alert" hidden></div>

          <form id="signup-form" class="form-stack" novalidate>
            <div class="field">
              <label class="field-label" for="signup-name">Full name</label>
              <input
                id="signup-name"
                name="name"
                type="text"
                class="field-input"
                placeholder="Jordan Patel"
                autocomplete="name"
                required
              />
              <span class="field-error" id="signup-name-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-email">Email</label>
              <input
                id="signup-email"
                name="email"
                type="email"
                class="field-input"
                placeholder="jordan@example.com"
                autocomplete="email"
                required
              />
              <span class="field-error" id="signup-email-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-password">Password</label>
              <div class="field-input-wrap">
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  class="field-input has-trailing"
                  placeholder="At least 6 characters"
                  autocomplete="new-password"
                  required
                />
                <button
                  type="button"
                  class="field-trailing-btn"
                  data-toggle-pw="signup-password"
                  aria-label="Show password"
                >
                  ${icon("eye")}
                </button>
              </div>
              <span class="field-error" id="signup-password-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-confirm">Confirm password</label>
              <input
                id="signup-confirm"
                name="confirmPassword"
                type="password"
                class="field-input"
                placeholder="Re-enter your password"
                autocomplete="new-password"
                required
              />
              <span class="field-error" id="signup-confirm-err"></span>
            </div>

            <div class="field">
              <span class="field-label">Daily sodium target</span>
              <div class="goal-presets" role="group" aria-label="Daily sodium target presets">
                <button type="button" class="preset-btn is-active" data-limit="1500">1,500 mg</button>
                <button type="button" class="preset-btn" data-limit="2000">2,000 mg</button>
                <button type="button" class="preset-btn" data-limit="2300">2,300 mg</button>
              </div>
              <span class="field-hint">You can update this target anytime in Profile.</span>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="signup-submit-btn">
              Create account
            </button>
          </form>
        </section>

        <p class="auth-footer">
          Already have a profile?
          <button type="button" class="text-link" id="goto-login-btn">Sign in</button>
        </p>
      </div>
    </main>
  `;

  root.querySelector("#auth-back-btn")?.addEventListener("click", onBack);
  root.querySelector("#goto-login-btn")?.addEventListener("click", onGoLogin);
  wirePasswordToggles(root);

  root.querySelectorAll("[data-limit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedLimit = Number(btn.getAttribute("data-limit"));
      root.querySelectorAll("[data-limit]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  const form = root.querySelector("#signup-form");
  const alertBox = root.querySelector("#signup-alert");
  const fields = {
    name: [root.querySelector("#signup-name"), root.querySelector("#signup-name-err")],
    email: [root.querySelector("#signup-email"), root.querySelector("#signup-email-err")],
    password: [root.querySelector("#signup-password"), root.querySelector("#signup-password-err")],
    confirmPassword: [root.querySelector("#signup-confirm"), root.querySelector("#signup-confirm-err")],
  };

  function clearErrors() {
    alertBox.hidden = true;
    alertBox.innerHTML = "";
    Object.values(fields).forEach(([input, err]) => {
      input.classList.remove("is-invalid");
      err.textContent = "";
    });
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const payload = {
      name: fields.name[0].value,
      email: fields.email[0].value,
      password: fields.password[0].value,
      confirmPassword: fields.confirmPassword[0].value,
      dailyLimitMg: selectedLimit,
    };

    const result = validateSignup(payload);
    if (!result.valid) {
      Object.entries(result.errors).forEach(([key, msg]) => {
        if (fields[key]) {
          fields[key][0].classList.add("is-invalid");
          fields[key][1].textContent = msg;
        }
      });
      return;
    }

    const btn = root.querySelector("#signup-submit-btn");
    btn.disabled = true;
    btn.textContent = "Creating profile...";

    window.setTimeout(() => {
      const res = signupUser(payload);
      if (!res.ok) {
        btn.disabled = false;
        btn.textContent = "Create account";
        alertBox.hidden = false;
        alertBox.className = "alert-box alert-error";
        alertBox.setAttribute("role", "alert");
        alertBox.style.marginBottom = "16px";
        alertBox.innerHTML = `${icon("alert")}<span>${esc(res.error)}</span>`;
        return;
      }
      onSuccess(res.user);
    }, 260);
  });
}
