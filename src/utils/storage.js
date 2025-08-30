// src/utils/storage.js
const KEY = "trajets";

export function loadTrajets() {
  try {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("loadTrajets error:", e);
    return [];
  }
}

export function saveTrajets(trajets) {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(trajets ?? []));
  } catch (e) {
    console.error("saveTrajets error:", e);
  }
}
