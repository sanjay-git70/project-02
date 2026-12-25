/**
 * Profile view with editable display name, daily sodium target, and logout action.
 */

import { esc, showToast } from "../ui/components.js";
import { icon } from "../ui/icons.js";
import { validateProfile } from "../validation.js";

export function renderProfile(
  container,
  { user, savedCount, todayLog, onUpdateProfile, onLogout }
) {
  const initial = (user?.name || "L").trim().charAt(0).toUpperCase();
  const totalLoggedMg = todayLog.reduce((sum, entry) => sum + (entry.sodiumMg || 0), 0);
  const currentLimit = user?.dailyLimitMg || 1500;

  container.innerHTML = `
    <div class="view-enter" style="display:flex;flex-direction:column;gap:20px;max-width:640px;">
      <section class="profile-hero" aria-label="Account summary">
        <div class="avatar-circle" aria-hidden="true">${esc(initial)}</div>
        <div class="profile-identity">
          <h2 class="profile-name">${esc(user?.name || "Guest")}</h2>
          <span class="profile-email">${esc(user?.email || "")}</span>
        </div>
      </section>

      <section class="stats-pair" aria-label="Kitchen summary">
        <div class="stat-card">
          <span class="stat-label">Logged today</span>
          <span class="stat-value">${totalLoggedMg} mg</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Saved recipes</span>
          <span class="stat-value">${savedCount}</span>
        </div>
      </section>

      <section class="panel panel-pad" aria-label="Edit profile and sodium target">
        <h3 class="section-heading">Daily sodium preferences</h3>
        <form id="profile-form" class="form-stack" novalidate>
          <div class="field">
            <label class="field-label" for="profile-name-input">Display name</label>
            <input
              id="profile-name-input"
              type="text"
              class="field-input"
              value="${esc(user?.name || "")}"
              required
            />
            <span class="field-error" id="profile-name-err"></span>
          </div>

          <div class="field">
            <label class="field-label" for="profile-limit-input">Daily sodium target (mg)</label>
            <div class="goal-presets" role="group" aria-label="Target presets" style="margin-bottom:6px;">
              ${[1500, 2000, 2300]
                .map(
                  (preset) => `
                <button
                  type="button"
                  class="preset-btn ${currentLimit === preset ? "is-active" : ""}"
                  data-target-preset="${preset}"
                >
                  ${preset.toLocaleString()} mg
                </button>
              `
                )
                .join("")}
            </div>
            <input
              id="profile-limit-input"
              type="number"
              inputmode="numeric"
              min="500"
              max="4000"
              step="50"
              class="field-input tabular"
              value="${esc(currentLimit)}"
              required
            />
            <span class="field-error" id="profile-limit-err"></span>
          </div>

          <div class="field">
            <label class="field-label" for="profile-note-input">Flavor note</label>
            <input
              id="profile-note-input"
              type="text"
              class="field-input"
              placeholder="e.g. Lemon, garlic, and smoked paprika"
              value="${esc(user?.preference || "")}"
            />
          </div>

          <button type="submit" class="btn btn-primary btn-full">Save changes</button>
        </form>
      </section>

      <section class="panel" aria-label="Session">
        <button type="button" class="row-item" id="profile-logout-btn">
          <div class="row-item-text">
            <span class="row-item-title" style="color:var(--status-danger);">Log out</span>
            <span class="row-item-desc">Sign out of this device session. Your saved meals stay stored locally.</span>
          </div>
          <span class="row-item-end" style="color:var(--status-danger);">${icon("logout")}</span>
        </button>
      </section>
    </div>
  `;

  const nameInput = container.querySelector("#profile-name-input");
  const limitInput = container.querySelector("#profile-limit-input");
  const noteInput = container.querySelector("#profile-note-input");
  const nameErr = container.querySelector("#profile-name-err");
  const limitErr = container.querySelector("#profile-limit-err");

  container.querySelectorAll("[data-target-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.getAttribute("data-target-preset"));
      limitInput.value = String(val);
      container.querySelectorAll("[data-target-preset]").forEach((b) =>
        b.classList.toggle("is-active", Number(b.getAttribute("data-target-preset")) === val)
      );
    });
  });

  limitInput?.addEventListener("input", () => {
    const val = Number(limitInput.value);
    container.querySelectorAll("[data-target-preset]").forEach((b) =>
      b.classList.toggle("is-active", Number(b.getAttribute("data-target-preset")) === val)
    );
  });

  container.querySelector("#profile-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    nameErr.textContent = "";
    limitErr.textContent = "";
    nameInput.classList.remove("is-invalid");
    limitInput.classList.remove("is-invalid");

    const check = validateProfile({
      name: nameInput.value,
      dailyLimitMg: limitInput.value,
    });

    if (!check.valid) {
      if (check.errors.name) {
        nameErr.textContent = check.errors.name;
        nameInput.classList.add("is-invalid");
      }
      if (check.errors.dailyLimitMg) {
        limitErr.textContent = check.errors.dailyLimitMg;
        limitInput.classList.add("is-invalid");
      }
      return;
    }

    onUpdateProfile({
      name: nameInput.value,
      dailyLimitMg: Number(limitInput.value),
      preference: noteInput.value,
    });
    showToast("Profile updated");
  });

  container.querySelector("#profile-logout-btn")?.addEventListener("click", onLogout);
}
