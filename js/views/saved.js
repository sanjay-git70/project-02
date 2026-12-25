/**
 * Saved meals & today's sodium log view.
 */

import { formatCategory } from "../data/meals.js";
import {
  attachImageFallbacks,
  esc,
  formatSodium,
  renderMealCard,
  renderStateCard,
} from "../ui/components.js";
import { icon } from "../ui/icons.js";

export function renderSaved(
  container,
  {
    user,
    meals,
    savedIds,
    todayLog,
    prefs,
    onOpenMeal,
    onToggleSave,
    onQuickLog,
    onRemoveLog,
    onBrowseMeals,
  }
) {
  const dailyLimitMg = user?.dailyLimitMg || 1500;
  const savedSet = new Set(savedIds);
  const savedMeals = meals.filter((m) => savedSet.has(m.id));
  const totalLoggedMg = todayLog.reduce((sum, entry) => sum + (entry.sodiumMg || 0), 0);

  container.innerHTML = `
    <div class="view-enter" style="display:flex;flex-direction:column;gap:24px;">
      <section aria-label="Today's logged meals">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;gap:12px;">
          <h2 class="section-heading" style="margin:0;">Today's log</h2>
          <span class="mono" style="font-size:0.875rem;color:var(--text-secondary);">
            ${totalLoggedMg} / ${dailyLimitMg} mg
          </span>
        </div>

        ${
          todayLog.length === 0
            ? renderStateCard({
                iconName: "bowl",
                title: "Nothing logged yet today",
                copy: "Tap the plus button on any recipe to add it to your daily sodium total.",
                actionLabel: "Browse meals",
                actionAttr: 'id="saved-browse-log-btn"',
              })
            : `
            <div class="panel">
              <div class="logged-list">
                ${todayLog
                  .map(
                    (entry) => `
                  <div class="logged-row">
                    <div class="logged-info">
                      <span class="logged-title">${esc(entry.title)}</span>
                      <span class="logged-sub">
                        ${esc(formatCategory(entry.category))} · ${entry.servings} serving${entry.servings > 1 ? "s" : ""} · ${esc(formatSodium(entry.sodiumMg, dailyLimitMg, prefs.unit))}
                      </span>
                    </div>
                    <button
                      type="button"
                      class="icon-btn"
                      data-remove-log="${esc(entry.entryId)}"
                      aria-label="Remove ${esc(entry.title)} from today's log"
                    >
                      ${icon("trash")}
                    </button>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
        }
      </section>

      <section aria-label="Saved meals">
        <h2 class="section-heading">Saved recipes (${savedMeals.length})</h2>
        ${
          savedMeals.length === 0
            ? renderStateCard({
                iconName: "bookmark",
                title: "No saved recipes",
                copy: "Bookmark your favorite breakfast, lunch, and dinner dishes so they are always one tap away.",
                actionLabel: "Explore catalog",
                actionAttr: 'id="saved-browse-btn"',
              })
            : `
            <div class="meal-grid">
              ${savedMeals
                .map((meal) =>
                  renderMealCard(meal, {
                    isSaved: true,
                    dailyLimitMg,
                    unit: prefs.unit,
                  })
                )
                .join("")}
            </div>
          `
        }
      </section>
    </div>
  `;

  attachImageFallbacks(container);

  container.querySelector("#saved-browse-log-btn")?.addEventListener("click", onBrowseMeals);
  container.querySelector("#saved-browse-btn")?.addEventListener("click", onBrowseMeals);

  container.querySelectorAll("[data-remove-log]").forEach((btn) => {
    btn.addEventListener("click", () => onRemoveLog(btn.getAttribute("data-remove-log")));
  });

  container.querySelectorAll("[data-open-meal]").forEach((btn) => {
    btn.addEventListener("click", () => onOpenMeal(btn.getAttribute("data-open-meal")));
  });

  container.querySelectorAll("[data-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onToggleSave(btn.getAttribute("data-toggle-save"));
    });
  });

  container.querySelectorAll("[data-quick-log]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onQuickLog(btn.getAttribute("data-quick-log"));
    });
  });
}
