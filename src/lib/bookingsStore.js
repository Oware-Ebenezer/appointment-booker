// The only place that knows *where* bookings live.
//
// When the backend arrives, replace the bodies of load() and save() with
// fetch() calls (and make them async). Nothing else in the app should need
// to change.

const STORAGE_KEY = "bookings";

export const bookingsStore = {
  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  save(bookings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch (error) {
      console.warn("Could not save bookings", error);
    }
  },
};

export function createId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now());
}
