/**
 * Home feed view: daily sodium allowance, category filters, search, sorting,
 * loading/empty/error states, and responsive meal catalog.
 */

import { CATEGORY_OPTIONS } from "../data/meals.js";
import {
  attachImageFallbacks,
  esc,
  renderMealCard,
  renderSkeletonGrid,
  renderStateCard,
} from "../ui/components.js";
import { icon } from "../ui/icons.js";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function getFilteredMeals(meals, { category, query, sortBy }) {
  const term = String(query || "").trim().toLowerCase();
  const filtered = meals.filter((meal) => {
    const matchesCategory = category === "all" || meal.category === category;
    if (!matchesCategory) return false;
    if (!term) return true;
    const inTitle = meal.title.toLowerCase().includes(term);
    const inSummary = meal.summary.toLowerCase().includes(term);
    const inCategory = meal.category.toLowerCase().includes(term);
    const inIngredients = meal.ingredients.some((i) =>
      i.item.toLowerCase().includes(term)
    );
    return inTitle || inSummary || inCategory || inIngredients;
  });

  const sorted = [...filtered];
  if (sortBy === "sodium") {
    sorted.sort((a, b) => a.sodiumMg - b.sodiumMg);
  } else if (sortBy === "time") {
    sorted.sort((a, b) => a.prepMinutes - b.prepMinutes);
  } else if (sortBy === "calories") {
    sorted.sort((a, b) => a.calories - b.calories);
  }
  return sorted;
}

export function renderHome(
  container,
  {
    user,
    meals,
    savedIds,
    todayLog,
    prefs,
    filters,
    status,
    onFilterChange,
    onOpenMeal,
    onToggleSave,
    onQuickLog,
    onRetry,
    onNavigateSaved,
  }
) {
  const firstName = (user?.name || "Chef").split(" ")[0];
  const dailyLimitMg = user?.dailyLimitMg || 1500;
  const totalLoggedMg = todayLog.reduce((sum, entry) => sum + (entry.sodiumMg || 0), 0);
  const ratio = Math.min(1, totalLoggedMg / dailyLimitMg);
  const pct = Math.round((totalLoggedMg / dailyLimitMg) * 100);
  const remainingMg = Math.max(0, dailyLimitMg - totalLoggedMg);

  let statusClass = "";
  let statusText = `${remainingMg} mg remaining today`;
  if (totalLoggedMg > dailyLimitMg) {
    statusClass = "is-over";
    statusText = `${totalLoggedMg - dailyLimitMg} mg above daily goal`;
  } else if (pct >= 80) {
    statusClass = "is-warn";
    statusText = `${remainingMg} mg left — approaching goal`;
  }

  container.innerHTML = `
    <div class="view-enter" style="display:flex;flex-direction:column;gap:20px;">
      <header class="greeting-block">
        <h1 class="greeting-title">${getGreeting()}, ${esc(firstName)}</h1>
        <p class="greeting-sub">Low-salt recipes built around citrus, herbs, and fresh texture.</p>
      </header>

      <section class="allowance-card" aria-label="Daily sodium allowance">
        <div class="allowance-top">
          <span class="allowance-label">Today's sodium intake</span>
          <div class="allowance-value">
            ${totalLoggedMg} mg <span>/ ${dailyLimitMg} mg (${pct}%)</span>
          </div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Daily sodium progress">
          <div class="progress-fill ${statusClass}" style="transform: scaleX(${ratio.toFixed(3)});"></div>
        </div>
        <div class="allowance-meta">
          <span class="${statusClass === "is-over" ? "allowance-status-over" : statusClass === "is-warn" ? "allowance-status-warn" : ""}">
            ${esc(statusText)}
          </span>
          <button type="button" class="filter-toggle-btn" id="home-view-log-btn">
            ${todayLog.length} meal${todayLog.length === 1 ? "" : "s"} logged
          </button>
        </div>
      </section>

      <section class="controls-stack" aria-label="Search and filter meals">
        <div class="search-row">
          <div class="field-input-wrap">
            <span class="field-leading-icon">${icon("search")}</span>
            <input
              id="meal-search-input"
              type="search"
              class="field-input has-leading ${filters.query ? "has-trailing" : ""}"
              placeholder="Search meals or ingredients"
              value="${esc(filters.query)}"
              aria-label="Search low-salt meals or ingredients"
            />
            ${
              filters.query
                ? `<button type="button" class="field-trailing-btn" id="clear-search-btn" aria-label="Clear search">${icon("close")}</button>`
                : ""
            }
          </div>
          <select id="meal-sort-select" class="sort-select" aria-label="Sort meals">
            <option value="sodium" ${filters.sortBy === "sodium" ? "selected" : ""}>Lowest sodium</option>
            <option value="time" ${filters.sortBy === "time" ? "selected" : ""}>Quickest</option>
            <option value="calories" ${filters.sortBy === "calories" ? "selected" : ""}>Lowest kcal</option>
          </select>
        </div>

        <div class="segmented" role="tablist" aria-label="Meal category">
          ${CATEGORY_OPTIONS.map(
            (cat) => `
            <button
              type="button"
              role="tab"
              aria-selected="${filters.category === cat.id ? "true" : "false"}"
              class="segmented-btn ${filters.category === cat.id ? "is-active" : ""}"
              data-category="${esc(cat.id)}"
            >
              ${esc(cat.label)}
            </button>
          `
          ).join("")}
        </div>
      </section>

      <div id="home-results-region"></div>
    </div>
  `;

  container.querySelector("#home-view-log-btn")?.addEventListener("click", onNavigateSaved);

  const searchInput = container.querySelector("#meal-search-input");
  const clearBtn = container.querySelector("#clear-search-btn");
  const sortSelect = container.querySelector("#meal-sort-select");

  searchInput?.addEventListener("input", (e) => {
    onFilterChange({ query: e.target.value });
  });

  clearBtn?.addEventListener("click", () => {
    onFilterChange({ query: "" });
    container.querySelector("#meal-search-input")?.focus();
  });

  sortSelect?.addEventListener("change", (e) => {
    onFilterChange({ sortBy: e.target.value });
  });

  container.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onFilterChange({ category: btn.getAttribute("data-category") });
    });
  });

  updateHomeResults(container, {
    meals,
    savedIds,
    prefs,
    dailyLimitMg,
    filters,
    status,
    onOpenMeal,
    onToggleSave,
    onQuickLog,
    onRetry,
    onClearAllFilters: () => onFilterChange({ query: "", category: "all" }),
  });
}

export function updateHomeResults(
  container,
  {
    meals,
    savedIds,
    prefs,
    dailyLimitMg,
    filters,
    status,
    onOpenMeal,
    onToggleSave,
    onQuickLog,
    onRetry,
    onClearAllFilters,
  }
) {
  const region = container.querySelector("#home-results-region");
  if (!region) return;

  if (status === "loading") {
    region.innerHTML = renderSkeletonGrid(6);
    return;
  }

  if (status === "error") {
    region.innerHTML = renderStateCard({
      iconName: "alert",
      isError: true,
      title: "Unable to load meal suggestions",
      copy: "Something interrupted the local recipe catalog. Check your connection or try loading again.",
      actionLabel: "Retry loading",
      actionAttr: 'id="retry-meals-btn"',
    });
    region.querySelector("#retry-meals-btn")?.addEventListener("click", onRetry);
    return;
  }

  const list = getFilteredMeals(meals, filters);
  if (list.length === 0) {
    region.innerHTML = renderStateCard({
      iconName: "search",
      title: "No matching low-salt meals",
      copy: `We couldn't find recipes matching "${filters.query || filters.category}". Try another ingredient like salmon, oats, or lentils.`,
      actionLabel: "Reset filters",
      actionAttr: 'id="reset-filters-btn"',
    });
    region.querySelector("#reset-filters-btn")?.addEventListener("click", onClearAllFilters);
    return;
  }

  const savedSet = new Set(savedIds);
  region.innerHTML = `
    <div class="results-bar" style="margin-bottom:12px;">
      <span>Showing <strong class="tabular">${list.length}</strong> ${list.length === 1 ? "recipe" : "recipes"}</span>
      <span>Estimates per serving</span>
    </div>
    <div class="meal-grid">
      ${list
        .map((meal) =>
          renderMealCard(meal, {
            isSaved: savedSet.has(meal.id),
            dailyLimitMg,
            unit: prefs.unit,
          })
        )
        .join("")}
    </div>
  `;

  attachImageFallbacks(region);

  region.querySelectorAll("[data-open-meal]").forEach((btn) => {
    btn.addEventListener("click", () => onOpenMeal(btn.getAttribute("data-open-meal")));
  });

  region.querySelectorAll("[data-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onToggleSave(btn.getAttribute("data-toggle-save"));
    });
  });

  region.querySelectorAll("[data-quick-log]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onQuickLog(btn.getAttribute("data-quick-log"));
    });
  });
}
