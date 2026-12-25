/**
 * Meal detail bottom sheet with serving scaler, ingredient checklist,
 * sodium breakdown, preparation steps, and save/log actions.
 */

import { formatCategory, getSodiumLabel } from "../data/meals.js";
import { attachImageFallbacks, esc, formatSodium, renderMealMedia } from "../ui/components.js";
import { icon } from "../ui/icons.js";

function formatQty(amount, servings) {
  const scaled = amount * servings;
  if (Number.isInteger(scaled)) return String(scaled);
  return scaled.toFixed(scaled < 1 ? 2 : 1).replace(/\.0$/, "");
}

export function openMealDetailSheet(
  meal,
  { isSaved, dailyLimitMg, unit, onToggleSave, onLogMeal }
) {
  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot || !meal) return;

  let servings = 1;
  let savedState = isSaved;
  const checkedIndices = new Set();

  function render() {
    const scaledSodium = Math.round(meal.sodiumMg * servings);
    const scaledCalories = Math.round(meal.calories * servings);
    const dailyPct = Math.round((scaledSodium / (dailyLimitMg || 1500)) * 100);
    const sodiumMeta = getSodiumLabel(meal.sodiumMg);

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="meal-sheet-title">
        <div class="modal-sheet">
          <div class="sheet-handle" aria-hidden="true"></div>
          <div class="sheet-header">
            <h2 class="sheet-title" id="meal-sheet-title">${esc(formatCategory(meal.category))} recipe</h2>
            <div style="display:flex;align-items:center;gap:2px;">
              <button
                type="button"
                class="icon-btn save-btn ${savedState ? "is-saved" : ""}"
                id="detail-save-btn"
                aria-label="${savedState ? "Remove from saved" : "Save meal"}"
                aria-pressed="${savedState ? "true" : "false"}"
              >
                ${icon(savedState ? "bookmarkFilled" : "bookmark")}
              </button>
              <button type="button" class="icon-btn" data-close-modal="true" aria-label="Close recipe">
                ${icon("close")}
              </button>
            </div>
          </div>

          <div class="sheet-body">
            ${renderMealMedia(meal, "detail-media")}

            <div class="detail-meta-row">
              ${esc(formatCategory(meal.category))} <span aria-hidden="true">·</span> ${meal.prepMinutes} min <span aria-hidden="true">·</span> ${esc(sodiumMeta.label)}
            </div>
            <h3 class="detail-title">${esc(meal.title)}</h3>
            <p class="detail-desc">${esc(meal.summary)}</p>

            <div class="detail-metrics">
              <div class="metric-item">
                <span class="metric-label">Sodium</span>
                <span class="metric-value">${esc(formatSodium(scaledSodium, dailyLimitMg, unit))}</span>
              </div>
              <div class="metric-item">
                <span class="metric-label">Daily goal</span>
                <span class="metric-value">${dailyPct}%</span>
              </div>
              <div class="metric-item">
                <span class="metric-label">Energy</span>
                <span class="metric-value">${scaledCalories} kcal</span>
              </div>
            </div>

            <section class="detail-section" aria-label="Ingredients">
              <div class="detail-section-head">
                <h4 class="detail-section-title">Ingredients</h4>
                <div class="scaler-group" role="group" aria-label="Servings">
                  ${[1, 2, 4]
                    .map(
                      (n) => `
                    <button
                      type="button"
                      class="scaler-btn ${servings === n ? "is-active" : ""}"
                      data-scale="${n}"
                    >
                      ${n}x
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
              <ul class="ingredient-list">
                ${meal.ingredients
                  .map(
                    (ing, idx) => `
                  <li class="ingredient-row">
                    <label class="ingredient-check">
                      <input
                        type="checkbox"
                        data-ing-idx="${idx}"
                        ${checkedIndices.has(idx) ? "checked" : ""}
                      />
                      <span>
                        <strong>${esc(formatQty(ing.amount, servings))} ${esc(ing.unit)}</strong>
                        ${esc(ing.item)}
                      </span>
                    </label>
                    <span class="ingredient-sodium">${Math.round(ing.sodiumMg * servings)} mg</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </section>

            <section class="detail-section" aria-label="Preparation instructions">
              <div class="detail-section-head">
                <h4 class="detail-section-title">Preparation</h4>
              </div>
              <ol class="step-list">
                ${meal.steps
                  .map(
                    (step, idx) => `
                  <li class="step-row">
                    <span class="step-num" aria-hidden="true">${idx + 1}</span>
                    <p class="step-text">${esc(step)}</p>
                  </li>
                `
                  )
                  .join("")}
              </ol>
            </section>

            <aside class="tip-box" aria-label="Low-salt kitchen note">
              <strong>Low-salt tip:</strong> ${esc(meal.tip)}
            </aside>
          </div>

          <div class="sheet-footer">
            <button type="button" class="btn btn-primary btn-full" id="detail-log-btn">
              Log ${servings} serving${servings > 1 ? "s" : ""} (${scaledSodium} mg)
            </button>
          </div>
        </div>
      </div>
    `;

    attachImageFallbacks(modalRoot);

    modalRoot.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target === el || el.tagName === "BUTTON") {
          modalRoot.innerHTML = "";
        }
      });
    });

    modalRoot.querySelector("#detail-save-btn")?.addEventListener("click", () => {
      savedState = onToggleSave(meal.id);
      render();
    });

    modalRoot.querySelectorAll("[data-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        servings = Number(btn.getAttribute("data-scale"));
        render();
      });
    });

    modalRoot.querySelectorAll("[data-ing-idx]").forEach((box) => {
      box.addEventListener("change", (e) => {
        const idx = Number(e.target.getAttribute("data-ing-idx"));
        if (e.target.checked) checkedIndices.add(idx);
        else checkedIndices.delete(idx);
      });
    });

    modalRoot.querySelector("#detail-log-btn")?.addEventListener("click", () => {
      onLogMeal(meal.id, servings);
      modalRoot.innerHTML = "";
    });
  }

  render();
}
