// Local calendar date as YYYY-MM-DD. Deliberately not toISOString(), which
// converts to UTC and returns "yesterday" for anyone west of Greenwich.
export function todayISO() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

// Current local time as HH:MM, comparable with an <input type="time"> value.
export function nowHHMM() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;
}
