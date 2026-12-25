/**
 * Splash screen view for Lowspark.
 */

import { attachImageFallbacks } from "../ui/components.js";
import { icon } from "../ui/icons.js";

export function renderSplash(root, { onStart, onLogin }) {
  root.innerHTML = `
    <main class="splash-screen view-enter">
      <header class="splash-brand">
        <div class="brand-mark">${icon("spark")}</div>
        <span class="brand-wordmark">Lowspark</span>
      </header>

      <section class="splash-content" aria-label="Welcome to Lowspark">
        <div class="splash-media">
          <img
            src="/src/assets/images/meal_lemon_salmon_1798204556248.jpg"
            alt="Herb-baked wild salmon with charred lemon, broccolini, and quinoa"
            referrerpolicy="no-referrer"
            data-fallback-icon="fish"
            data-fallback-title="Lowspark Fresh Meals"
          />
        </div>
        <div class="splash-copy">
          <h1 class="splash-title">Full flavor, gently salted.</h1>
          <p class="splash-subtitle">
            Everyday breakfast, lunch, and dinner recipes crafted with herbs, citrus, and clear sodium estimates for your daily table.
          </p>
          <div class="splash-actions">
            <button type="button" class="btn btn-primary btn-full" id="splash-start-btn">
              Get started
            </button>
            <button type="button" class="btn btn-secondary btn-full" id="splash-login-btn">
              I already have an account
            </button>
          </div>
        </div>
      </section>

      <footer style="font-size: 0.8125rem; color: var(--text-tertiary);">
        Offline-ready recipe guide · Stored locally on your device
      </footer>
    </main>
  `;

  attachImageFallbacks(root);
  root.querySelector("#splash-start-btn")?.addEventListener("click", onStart);
  root.querySelector("#splash-login-btn")?.addEventListener("click", onLogin);
}
