/**
 * Lowspark application controller.
 * Coordinates routing, LocalStorage state, theme, navigation, and modal dialogs.
 */

import { getCurrentUser, logoutUser, updateUserProfile } from "./auth.js";
import { MEALS } from "./data/meals.js";
import {
  addMealLog,
  clearAllAppData,
  ensureSeedData,
  getPrefs,
  getSavedIds,
  getTodayLog,
  removeMealLog,
  resetTodayLog,
  savePrefs,
  toggleSavedId,
} from "./storage.js";
import { esc, openConfirmSheet, showToast } from "./ui/components.js";
import { icon } from "./ui/icons.js";
import { renderLogin, renderSignup } from "./views/auth.js";
import { renderHome, updateHomeResults } from "./views/home.js";
import { openMealDetailSheet } from "./views/mealDetail.js";
import { renderProfile } from "./views/profile.js";
import { renderSaved } from "./views/saved.js";
import { renderSettings } from "./views/settings.js";
import { renderSplash } from "./views/splash.js";

const NAV_ITEMS = [
  { id: "home", label: "Meals", iconName: "home" },
  { id: "saved", label: "Saved", iconName: "bookmark" },
  { id: "profile", label: "Profile", iconName: "user" },
  { id: "settings", label: "Settings", iconName: "settings" },
];

const PAGE_TITLES = {
  home: "Lowspark",
  saved: "Saved & Log",
  profile: "Profile",
  settings: "Settings",
};

const state = {
  screen: "splash", // splash | login | signup | home | saved | profile | settings
  user: null,
  prefs: getPrefs(),
  filters: {
    category: "all",
    query: "",
    sortBy: "sodium",
  },
  catalogStatus: "ready", // loading | ready | error
  savedIds: [],
  todayLog: [],
};

const root = document.getElementById("app");
let loadTimer = null;

function applyTheme(theme) {
  const mode = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", mode);
  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) {
    metaTheme.setAttribute("content", mode === "dark" ? "#0F1513" : "#F7F9F8");
  }
}

function hydrateUserData() {
  if (!state.user) {
    state.savedIds = [];
    state.todayLog = [];
    return;
  }
  state.savedIds = getSavedIds(state.user.id);
  state.todayLog = getTodayLog(state.user.id);
}

function triggerCatalogLoad() {
  if (loadTimer) window.clearTimeout(loadTimer);
  state.catalogStatus = "loading";
  if (state.screen === "home") renderCurrentContent();

  loadTimer = window.setTimeout(() => {
    state.catalogStatus = state.prefs.simulateError ? "error" : "ready";
    if (state.screen === "home") {
      updateHomeResults(root, {
        meals: MEALS,
        savedIds: state.savedIds,
        prefs: state.prefs,
        dailyLimitMg: state.user?.dailyLimitMg || 1500,
        filters: state.filters,
        status: state.catalogStatus,
        onOpenMeal: handleOpenMeal,
        onToggleSave: handleToggleSave,
        onQuickLog: handleQuickLog,
        onRetry: handleRetryCatalog,
        onClearAllFilters: () => handleFilterChange({ query: "", category: "all" }),
      });
    }
  }, 280);
}

function handleRetryCatalog() {
  if (state.prefs.simulateError) {
    state.prefs = savePrefs({ simulateError: false });
    showToast("Recipe catalog restored");
  }
  triggerCatalogLoad();
}

function handleToggleTheme() {
  const nextTheme = state.prefs.theme === "dark" ? "light" : "dark";
  state.prefs = savePrefs({ theme: nextTheme });
  applyTheme(nextTheme);
  if (state.screen === "settings") {
    renderCurrentContent();
  } else if (["home", "saved", "profile"].includes(state.screen)) {
    const themeBtn = root.querySelector("#topbar-theme-btn");
    if (themeBtn) {
      themeBtn.innerHTML = icon(nextTheme === "dark" ? "sun" : "moon");
      themeBtn.setAttribute(
        "aria-label",
        nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }
}

function handleToggleSave(mealId) {
  if (!state.user) return false;
  state.savedIds = toggleSavedId(state.user.id, mealId);
  const nowSaved = state.savedIds.includes(mealId);
  showToast(nowSaved ? "Saved to recipes" : "Removed from saved");
  if (state.screen === "home") {
    updateHomeResults(root, {
      meals: MEALS,
      savedIds: state.savedIds,
      prefs: state.prefs,
      dailyLimitMg: state.user.dailyLimitMg || 1500,
      filters: state.filters,
      status: state.catalogStatus,
      onOpenMeal: handleOpenMeal,
      onToggleSave: handleToggleSave,
      onQuickLog: handleQuickLog,
      onRetry: handleRetryCatalog,
      onClearAllFilters: () => handleFilterChange({ query: "", category: "all" }),
    });
  } else if (state.screen === "saved") {
    renderCurrentContent();
  }
  return nowSaved;
}

function handleLogMeal(mealId, servings = 1) {
  if (!state.user) return;
  const meal = MEALS.find((m) => m.id === mealId);
  if (!meal) return;
  state.todayLog = addMealLog(state.user.id, meal, servings);
  showToast(`Logged ${meal.title} (${Math.round(meal.sodiumMg * servings)} mg)`);
  if (state.screen === "home" || state.screen === "saved") {
    renderCurrentContent();
  }
}

function handleQuickLog(mealId) {
  handleLogMeal(mealId, 1);
}

function handleOpenMeal(mealId) {
  const meal = MEALS.find((m) => m.id === mealId);
  if (!meal) return;
  openMealDetailSheet(meal, {
    isSaved: state.savedIds.includes(meal.id),
    dailyLimitMg: state.user?.dailyLimitMg || 1500,
    unit: state.prefs.unit,
    onToggleSave: handleToggleSave,
    onLogMeal: handleLogMeal,
  });
}

function handleFilterChange(partial) {
  const prevCategory = state.filters.category;
  const prevSort = state.filters.sortBy;
  const hadQuery = Boolean(state.filters.query);

  state.filters = { ...state.filters, ...partial };
  const hasQuery = Boolean(state.filters.query);

  // Re-render full Home only when category/sort/clear-button visibility changes
  // so typing in search keeps input focus smoothly.
  if (
    prevCategory !== state.filters.category ||
    prevSort !== state.filters.sortBy ||
    hadQuery !== hasQuery
  ) {
    const activeInput = document.activeElement?.id === "meal-search-input";
    const selStart = activeInput ? document.activeElement.selectionStart : null;
    renderCurrentContent();
    if (activeInput) {
      const nextInput = root.querySelector("#meal-search-input");
      if (nextInput) {
        nextInput.focus();
        if (selStart !== null) nextInput.setSelectionRange(selStart, selStart);
      }
    }
    return;
  }

  updateHomeResults(root, {
    meals: MEALS,
    savedIds: state.savedIds,
    prefs: state.prefs,
    dailyLimitMg: state.user?.dailyLimitMg || 1500,
    filters: state.filters,
    status: state.catalogStatus,
    onOpenMeal: handleOpenMeal,
    onToggleSave: handleToggleSave,
    onQuickLog: handleQuickLog,
    onRetry: handleRetryCatalog,
    onClearAllFilters: () => handleFilterChange({ query: "", category: "all" }),
  });
}

function handleRequestLogout() {
  openConfirmSheet({
    title: "Log out of Lowspark?",
    message:
      "You'll return to the sign-in screen. Your saved recipes and today's meal log stay safely stored on this device.",
    confirmLabel: "Log out",
    danger: true,
    onConfirm: () => {
      logoutUser();
      state.user = null;
      hydrateUserData();
      state.screen = "login";
      render();
      showToast("Logged out");
    },
  });
}

function navigate(screen) {
  if (state.screen === screen) return;
  state.screen = screen;
  render();
  if (screen === "home" && state.catalogStatus === "ready") {
    // Keep instant render on tab switch; reload only if error simulation is active
    if (state.prefs.simulateError) triggerCatalogLoad();
  }
}

function renderShell() {
  const isDark = state.prefs.theme === "dark";
  root.innerHTML = `
    <div class="app-shell">
      <aside class="side-nav" aria-label="Primary navigation">
        <div class="splash-brand" style="padding: 0 6px;">
          <div class="brand-mark">${icon("spark")}</div>
          <span class="brand-wordmark">Lowspark</span>
        </div>

        <nav class="side-nav-links">
          ${NAV_ITEMS.map(
            (item) => `
            <button
              type="button"
              class="side-nav-btn ${state.screen === item.id ? "is-active" : ""}"
              data-nav="${item.id}"
              aria-current="${state.screen === item.id ? "page" : "false"}"
            >
              ${icon(item.iconName)}
              <span>${esc(item.label)}</span>
            </button>
          `
          ).join("")}
        </nav>

        <div class="side-nav-footer">
          <button type="button" class="side-nav-btn" id="sidebar-logout-btn" style="width:100%;">
            ${icon("logout")}
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div class="main-column">
        <header class="topbar">
          <h1 class="topbar-title">${esc(PAGE_TITLES[state.screen] || "Lowspark")}</h1>
          <div class="topbar-actions">
            <button
              type="button"
              class="icon-btn"
              id="topbar-theme-btn"
              aria-label="${isDark ? "Switch to light mode" : "Switch to dark mode"}"
            >
              ${icon(isDark ? "sun" : "moon")}
            </button>
          </div>
        </header>

        <main class="page-content" id="page-content"></main>
      </div>

      <nav class="bottom-nav" aria-label="Primary navigation">
        ${NAV_ITEMS.map(
          (item) => `
          <button
            type="button"
            class="nav-tab ${state.screen === item.id ? "is-active" : ""}"
            data-nav="${item.id}"
            aria-current="${state.screen === item.id ? "page" : "false"}"
          >
            ${icon(item.iconName)}
            <span>${esc(item.label)}</span>
          </button>
        `
        ).join("")}
      </nav>
    </div>
  `;

  root.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav")));
  });
  root.querySelector("#topbar-theme-btn")?.addEventListener("click", handleToggleTheme);
  root.querySelector("#sidebar-logout-btn")?.addEventListener("click", handleRequestLogout);
}

function renderCurrentContent() {
  const content = root.querySelector("#page-content");
  if (!content) return;

  if (state.screen === "home") {
    renderHome(content, {
      user: state.user,
      meals: MEALS,
      savedIds: state.savedIds,
      todayLog: state.todayLog,
      prefs: state.prefs,
      filters: state.filters,
      status: state.catalogStatus,
      onFilterChange: handleFilterChange,
      onOpenMeal: handleOpenMeal,
      onToggleSave: handleToggleSave,
      onQuickLog: handleQuickLog,
      onRetry: handleRetryCatalog,
      onNavigateSaved: () => navigate("saved"),
    });
    return;
  }

  if (state.screen === "saved") {
    renderSaved(content, {
      user: state.user,
      meals: MEALS,
      savedIds: state.savedIds,
      todayLog: state.todayLog,
      prefs: state.prefs,
      onOpenMeal: handleOpenMeal,
      onToggleSave: handleToggleSave,
      onQuickLog: handleQuickLog,
      onRemoveLog: (entryId) => {
        state.todayLog = removeMealLog(state.user.id, entryId);
        showToast("Removed from today's log");
        renderCurrentContent();
      },
      onBrowseMeals: () => navigate("home"),
    });
    return;
  }

  if (state.screen === "profile") {
    renderProfile(content, {
      user: state.user,
      savedCount: state.savedIds.length,
      todayLog: state.todayLog,
      onUpdateProfile: (updates) => {
        const updated = updateUserProfile(state.user.id, updates);
        if (updated) {
          state.user = updated;
          renderCurrentContent();
        }
      },
      onLogout: handleRequestLogout,
    });
    return;
  }

  if (state.screen === "settings") {
    renderSettings(content, {
      prefs: state.prefs,
      onToggleTheme: handleToggleTheme,
      onChangeUnit: (unit) => {
        state.prefs = savePrefs({ unit });
        showToast(unit === "pct" ? "Showing % of daily goal" : "Showing milligrams (mg)");
        renderCurrentContent();
      },
      onToggleSimulateError: () => {
        const next = !state.prefs.simulateError;
        state.prefs = savePrefs({ simulateError: next });
        state.catalogStatus = next ? "error" : "ready";
        showToast(next ? "Error state enabled on Home" : "Normal catalog restored");
        renderCurrentContent();
      },
      onResetLog: () => {
        openConfirmSheet({
          title: "Clear today's meal log?",
          message: "This resets today's sodium intake tally back to 0 mg.",
          confirmLabel: "Clear log",
          danger: true,
          onConfirm: () => {
            state.todayLog = resetTodayLog(state.user.id);
            showToast("Today's log cleared");
          },
        });
      },
      onResetAllData: () => {
        openConfirmSheet({
          title: "Restore demo data?",
          message:
            "This removes custom accounts, saved recipes, and logs stored in LocalStorage, then resets Lowspark to its initial demo state.",
          confirmLabel: "Restore demo",
          danger: true,
          onConfirm: () => {
            clearAllAppData();
            state.user = null;
            state.prefs = getPrefs();
            applyTheme(state.prefs.theme);
            state.filters = { category: "all", query: "", sortBy: "sodium" };
            state.catalogStatus = "ready";
            state.screen = "splash";
            render();
            showToast("Demo data restored");
          },
        });
      },
      onLogout: handleRequestLogout,
    });
  }
}

function render() {
  if (!root) return;
  document.getElementById("modal-root").innerHTML = "";

  if (state.screen === "splash") {
    renderSplash(root, {
      onStart: () => {
        state.screen = "signup";
        render();
      },
      onLogin: () => {
        state.screen = "login";
        render();
      },
    });
    return;
  }

  if (state.screen === "login") {
    renderLogin(root, {
      onSuccess: (user) => {
        state.user = user;
        hydrateUserData();
        state.screen = "home";
        render();
        triggerCatalogLoad();
      },
      onGoSignup: () => {
        state.screen = "signup";
        render();
      },
      onBack: () => {
        state.screen = "splash";
        render();
      },
    });
    return;
  }

  if (state.screen === "signup") {
    renderSignup(root, {
      onSuccess: (user) => {
        state.user = user;
        hydrateUserData();
        state.screen = "home";
        render();
        triggerCatalogLoad();
        showToast("Welcome to Lowspark");
      },
      onGoLogin: () => {
        state.screen = "login";
        render();
      },
      onBack: () => {
        state.screen = "splash";
        render();
      },
    });
    return;
  }

  // Protected routes
  if (!state.user) {
    state.screen = "login";
    render();
    return;
  }

  renderShell();
  renderCurrentContent();
  window.scrollTo({ top: 0 });
}

function boot() {
  ensureSeedData();
  state.prefs = getPrefs();
  applyTheme(state.prefs.theme);

  const existingUser = getCurrentUser();
  if (existingUser) {
    state.user = existingUser;
    hydrateUserData();
    state.screen = "home";
    render();
    triggerCatalogLoad();
  } else {
    state.screen = "splash";
    render();
  }

  // Allow Escape key to dismiss active bottom sheets/dialogs
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modalRoot = document.getElementById("modal-root");
      if (modalRoot && modalRoot.innerHTML.trim() !== "") {
        modalRoot.innerHTML = "";
      }
    }
  });
}

boot();
