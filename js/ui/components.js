/**
 * Shared UI helpers and reusable markup builders for Lowspark.
 */

import { formatCategory, getSodiumLabel } from "../data/meals.js";
import { icon } from "./icons.js";

export function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatSodium(sodiumMg, dailyLimitMg = 1500, unit = "mg") {
  const safeMg = Math.round(Number(sodiumMg) || 0);
  if (unit === "pct") {
    const pct = Math.max(1, Math.round((safeMg / (dailyLimitMg || 1500)) * 100));
    return `${pct}% goal`;
  }
  return `${safeMg} mg`;
}

export function showToast(message) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = message;
  root.appendChild(el);
  window.setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 180ms ease";
    window.setTimeout(() => el.remove(), 200);
  }, 2400);
}

export function renderMealMedia(meal, className = "meal-media") {
  if (meal.image) {
    return `
      <div class="${className}">
        <img
          src="${esc(meal.image)}"
          alt="${esc(meal.title)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          data-fallback-icon="${esc(meal.illustrationIcon || "bowl")}"
          data-fallback-title="${esc(meal.title)}"
        />
      </div>
    `;
  }
  return `
    <div class="${className}">
      <div class="meal-illustration" aria-hidden="true">
        ${icon(meal.illustrationIcon || "bowl")}
        <span class="meal-illustration-label">${esc(formatCategory(meal.category))} Kitchen Plate</span>
      </div>
    </div>
  `;
}

export function attachImageFallbacks(container) {
  if (!container) return;
  container.querySelectorAll("img[data-fallback-icon]").forEach((img) => {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (!parent) return;
      const iconKey = img.getAttribute("data-fallback-icon") || "bowl";
      const title = img.getAttribute("data-fallback-title") || "Meal photo unavailable";
      parent.innerHTML = `
        <div class="meal-illustration" role="img" aria-label="${esc(title)}">
          ${icon(iconKey)}
          <span class="meal-illustration-label">${esc(title)}</span>
        </div>
      `;
    });
  });
}

export function renderMealCard(meal, { isSaved, dailyLimitMg, unit }) {
  const sodiumMeta = getSodiumLabel(meal.sodiumMg);
  const sodiumDisplay = formatSodium(meal.sodiumMg, dailyLimitMg, unit);
  return `
    <article class="meal-card">
      <button
        type="button"
        class="meal-card-trigger"
        data-open-meal="${esc(meal.id)}"
        aria-label="View recipe for ${esc(meal.title)}"
      >
        ${renderMealMedia(meal)}
        <div class="meal-body">
          <div class="meal-kicker">
            ${esc(formatCategory(meal.category))} <span aria-hidden="true">·</span> ${meal.prepMinutes} min <span aria-hidden="true">·</span> ${meal.calories} kcal
          </div>
          <h3 class="meal-title">${esc(meal.title)}</h3>
          <p class="meal-summary">${esc(meal.summary)}</p>
        </div>
      </button>
      <div class="meal-footer">
        <div class="sodium-readout ${sodiumMeta.className}">
          ${esc(sodiumDisplay)} <span class="sodium-note">· ${esc(sodiumMeta.label)}</span>
        </div>
        <div class="meal-actions">
          <button
            type="button"
            class="icon-btn save-btn ${isSaved ? "is-saved" : ""}"
            data-toggle-save="${esc(meal.id)}"
            aria-label="${isSaved ? "Remove from saved" : "Save meal"}: ${esc(meal.title)}"
            aria-pressed="${isSaved ? "true" : "false"}"
          >
            ${icon(isSaved ? "bookmarkFilled" : "bookmark")}
          </button>
          <button
            type="button"
            class="icon-btn"
            data-quick-log="${esc(meal.id)}"
            aria-label="Log ${esc(meal.title)} for today"
            title="Log meal today"
          >
            ${icon("plus")}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderSkeletonGrid(count = 6) {
  return `
    <div class="meal-grid" aria-busy="true" aria-label="Loading meals">
      ${Array.from({ length: count })
        .map(
          () => `
        <div class="skeleton-card">
          <div class="skeleton skeleton-media"></div>
          <div class="skeleton-body">
            <div class="skeleton skeleton-line short"></div>
            <div class="skeleton skeleton-line title"></div>
            <div class="skeleton skeleton-line"></div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

export function renderStateCard({
  iconName = "search",
  isError = false,
  title,
  copy,
  actionLabel = "",
  actionAttr = "",
}) {
  return `
    <div class="state-card" role="${isError ? "alert" : "status"}">
      <div class="state-icon ${isError ? "is-error" : ""}">
        ${icon(iconName)}
      </div>
      <h2 class="state-title">${esc(title)}</h2>
      <p class="state-copy">${esc(copy)}</p>
      ${
        actionLabel
          ? `<button type="button" class="btn btn-primary btn-sm" ${actionAttr}>${esc(actionLabel)}</button>`
          : ""
      }
    </div>
  `;
}

export function openConfirmSheet({
  title,
  message,
  confirmLabel = "Confirm",
  danger = false,
  onConfirm,
}) {
  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="confirm-sheet-title">
      <div class="modal-sheet is-compact">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 class="sheet-title" id="confirm-sheet-title">${esc(title)}</h2>
          <button type="button" class="icon-btn" data-close-modal="true" aria-label="Close dialog">
            ${icon("close")}
          </button>
        </div>
        <div class="sheet-body">
          <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.55;">
            ${esc(message)}
          </p>
        </div>
        <div class="sheet-footer">
          <button type="button" class="btn btn-secondary btn-full" data-close-modal="true" style="flex:1;">Cancel</button>
          <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"} btn-full" data-confirm-action="true" style="flex:1;">
            ${esc(confirmLabel)}
          </button>
        </div>
      </div>
    </div>
  `;

  const close = () => {
    modalRoot.innerHTML = "";
  };

  modalRoot.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target === el || el.tagName === "BUTTON") close();
    });
  });

  modalRoot.querySelector("[data-confirm-action]")?.addEventListener("click", () => {
    close();
    if (typeof onConfirm === "function") onConfirm();
  });
}
