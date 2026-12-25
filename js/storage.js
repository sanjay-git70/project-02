/**
 * LocalStorage persistence layer for Lowspark (no backend).
 */

const KEYS = {
  users: "lowspark_users_v1",
  session: "lowspark_session_v1",
  prefs: "lowspark_prefs_v1",
  savedPrefix: "lowspark_saved_v1_",
  logsPrefix: "lowspark_logs_v1_",
};

export const DEMO_USER_EMAIL = "maya@lowspark.app";
export const DEMO_USER_PASS = "LowSalt2026";

function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function simpleHash(input) {
  let hash = 5381;
  const text = String(input);
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 33) ^ text.charCodeAt(i);
  }
  return `ls_${(hash >>> 0).toString(16)}`;
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function ensureSeedData() {
  const users = readJson(KEYS.users, []);
  if (Array.isArray(users) && users.length > 0) return;

  const demoUser = {
    id: "usr_demo_maya",
    name: "Maya Lin",
    email: DEMO_USER_EMAIL,
    passwordHash: simpleHash(DEMO_USER_PASS),
    dailyLimitMg: 1500,
    preference: "Heart-healthy, fresh herbs over salt",
    createdAt: new Date().toISOString(),
  };

  writeJson(KEYS.users, [demoUser]);
  writeJson(`${KEYS.savedPrefix}${demoUser.id}`, [
    "citrus-berry-oats",
    "herb-baked-lemon-salmon",
  ]);
  writeJson(`${KEYS.logsPrefix}${demoUser.id}`, {
    date: todayKey(),
    entries: [
      {
        entryId: "seed_1",
        mealId: "citrus-berry-oats",
        title: "Citrus Berry Steel-Cut Oats",
        category: "breakfast",
        servings: 1,
        sodiumMg: 24,
        loggedAt: new Date().toISOString(),
      },
    ],
  });
}

export function getUsers() {
  ensureSeedData();
  return readJson(KEYS.users, []);
}

export function saveUsers(users) {
  return writeJson(KEYS.users, users);
}

export function getSession() {
  return readJson(KEYS.session, null);
}

export function setSession(userId) {
  return writeJson(KEYS.session, { userId, startedAt: new Date().toISOString() });
}

export function clearSession() {
  window.localStorage.removeItem(KEYS.session);
}

export function getPrefs() {
  const defaults = {
    theme: "light",
    unit: "mg", // "mg" | "pct"
    simulateError: false,
  };
  return { ...defaults, ...readJson(KEYS.prefs, {}) };
}

export function savePrefs(partial) {
  const next = { ...getPrefs(), ...partial };
  writeJson(KEYS.prefs, next);
  return next;
}

export function getSavedIds(userId) {
  if (!userId) return [];
  return readJson(`${KEYS.savedPrefix}${userId}`, []);
}

export function toggleSavedId(userId, mealId) {
  if (!userId) return [];
  const current = new Set(getSavedIds(userId));
  if (current.has(mealId)) {
    current.delete(mealId);
  } else {
    current.add(mealId);
  }
  const next = Array.from(current);
  writeJson(`${KEYS.savedPrefix}${userId}`, next);
  return next;
}

export function getTodayLog(userId) {
  if (!userId) return [];
  const stored = readJson(`${KEYS.logsPrefix}${userId}`, null);
  const key = todayKey();
  if (!stored || stored.date !== key || !Array.isArray(stored.entries)) {
    return [];
  }
  return stored.entries;
}

export function addMealLog(userId, meal, servings) {
  if (!userId) return [];
  const entries = getTodayLog(userId);
  const entry = {
    entryId: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    mealId: meal.id,
    title: meal.title,
    category: meal.category,
    servings,
    sodiumMg: Math.round(meal.sodiumMg * servings),
    loggedAt: new Date().toISOString(),
  };
  const next = [entry, ...entries];
  writeJson(`${KEYS.logsPrefix}${userId}`, { date: todayKey(), entries: next });
  return next;
}

export function removeMealLog(userId, entryId) {
  if (!userId) return [];
  const next = getTodayLog(userId).filter((item) => item.entryId !== entryId);
  writeJson(`${KEYS.logsPrefix}${userId}`, { date: todayKey(), entries: next });
  return next;
}

export function resetTodayLog(userId) {
  if (!userId) return [];
  writeJson(`${KEYS.logsPrefix}${userId}`, { date: todayKey(), entries: [] });
  return [];
}

export function clearAllAppData() {
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith("lowspark_"))
    .forEach((k) => window.localStorage.removeItem(k));
  ensureSeedData();
}
