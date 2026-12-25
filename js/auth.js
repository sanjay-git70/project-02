/**
 * Demo LocalStorage authentication service (no backend required).
 */

import {
  clearSession,
  getSession,
  getUsers,
  saveUsers,
  setSession,
  simpleHash,
} from "./storage.js";

export function getCurrentUser() {
  const session = getSession();
  if (!session || !session.userId) return null;
  const users = getUsers();
  return users.find((u) => u.id === session.userId) || null;
}

export function loginUser({ email, password }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!user || user.passwordHash !== simpleHash(password)) {
    return {
      ok: false,
      error: "Incorrect email or password. Try the demo account below or create a new profile.",
    };
  }

  setSession(user.id);
  return { ok: true, user };
}

export function signupUser({ name, email, password, dailyLimitMg = 1500 }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = getUsers();

  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return {
      ok: false,
      error: "An account with this email already exists. Try signing in instead.",
    };
  }

  const newUser = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: simpleHash(password),
    dailyLimitMg: Number(dailyLimitMg) || 1500,
    preference: "Fresh herbs, citrus, and no-salt seasonings",
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);
  setSession(newUser.id);
  return { ok: true, user: newUser };
}

export function updateUserProfile(userId, updates) {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) return null;

  const updated = {
    ...users[index],
    name: updates.name !== undefined ? String(updates.name).trim() : users[index].name,
    dailyLimitMg:
      updates.dailyLimitMg !== undefined
        ? Number(updates.dailyLimitMg)
        : users[index].dailyLimitMg,
    preference:
      updates.preference !== undefined
        ? String(updates.preference).trim()
        : users[index].preference,
  };

  users[index] = updated;
  saveUsers(users);
  return updated;
}

export function logoutUser() {
  clearSession();
}
