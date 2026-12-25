/**
 * Settings view: appearance theme, sodium display units, testing error state,
 * local data controls, Android package metadata, and logout.
 */

import { icon } from "../ui/icons.js";

export function renderSettings(
  container,
  {
    prefs,
    onToggleTheme,
    onChangeUnit,
    onToggleSimulateError,
    onResetLog,
    onResetAllData,
    onLogout,
  }
) {
  const isDark = prefs.theme === "dark";

  container.innerHTML = `
    <div class="view-enter" style="display:flex;flex-direction:column;gap:22px;max-width:640px;">
      <section aria-label="Appearance and display">
        <h2 class="section-heading">Display</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Dark appearance</span>
              <span class="row-item-desc">Switch between light botanical and low-glare dark surfaces.</span>
            </div>
            <button
              type="button"
              class="switch"
              role="switch"
              aria-checked="${isDark ? "true" : "false"}"
              aria-label="Toggle dark appearance"
              id="setting-theme-switch"
            ></button>
          </div>

          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Sodium readout format</span>
              <span class="row-item-desc">Show estimated sodium in milligrams or percentage of your daily goal.</span>
            </div>
            <select id="setting-unit-select" class="sort-select" style="min-height:40px;" aria-label="Sodium readout format">
              <option value="mg" ${prefs.unit === "mg" ? "selected" : ""}>mg</option>
              <option value="pct" ${prefs.unit === "pct" ? "selected" : ""}>% goal</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-label="Local data and testing">
        <h2 class="section-heading">Data &amp; testing</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Simulate recipe load error</span>
              <span class="row-item-desc">Turn on to preview the recoverable error state on the Home feed.</span>
            </div>
            <button
              type="button"
              class="switch"
              role="switch"
              aria-checked="${prefs.simulateError ? "true" : "false"}"
              aria-label="Simulate recipe load error"
              id="setting-error-switch"
            ></button>
          </div>

          <button type="button" class="row-item" id="setting-reset-log-btn">
            <div class="row-item-text">
              <span class="row-item-title">Clear today's meal log</span>
              <span class="row-item-desc">Reset today's sodium tally to 0 mg without touching saved recipes.</span>
            </div>
            <span class="row-item-end">${icon("chevronRight")}</span>
          </button>

          <button type="button" class="row-item" id="setting-reset-data-btn">
            <div class="row-item-text">
              <span class="row-item-title" style="color:var(--status-warn);">Restore demo data</span>
              <span class="row-item-desc">Reset all LocalStorage records and sign out to the welcome screen.</span>
            </div>
            <span class="row-item-end">${icon("chevronRight")}</span>
          </button>
        </div>
      </section>

      <section aria-label="Application information">
        <h2 class="section-heading">About Lowspark</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Android package ID</span>
              <span class="row-item-desc mono">com.lowspark.meals</span>
            </div>
          </div>
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Version</span>
              <span class="row-item-desc mono">1.0.0</span>
            </div>
          </div>
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Storage</span>
              <span class="row-item-desc">LocalStorage only · No backend server</span>
            </div>
          </div>
        </div>
      </section>

      <section class="panel" aria-label="Account session">
        <button type="button" class="row-item" id="setting-logout-btn">
          <div class="row-item-text">
            <span class="row-item-title" style="color:var(--status-danger);">Log out</span>
            <span class="row-item-desc">Return to the sign-in screen.</span>
          </div>
          <span class="row-item-end" style="color:var(--status-danger);">${icon("logout")}</span>
        </button>
      </section>
    </div>
  `;

  container.querySelector("#setting-theme-switch")?.addEventListener("click", onToggleTheme);
  container.querySelector("#setting-unit-select")?.addEventListener("change", (e) => {
    onChangeUnit(e.target.value);
  });
  container.querySelector("#setting-error-switch")?.addEventListener("click", onToggleSimulateError);
  container.querySelector("#setting-reset-log-btn")?.addEventListener("click", onResetLog);
  container.querySelector("#setting-reset-data-btn")?.addEventListener("click", onResetAllData);
  container.querySelector("#setting-logout-btn")?.addEventListener("click", onLogout);
}
