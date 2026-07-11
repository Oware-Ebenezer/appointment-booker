// Pure helpers over a list of bookings. No React, no storage — so this file
// can be unit-tested on its own and reused on a server later.

export const STATUSES = ["booked", "checked-in", "completed", "cancelled"];
export const CLOSED_STATUSES = ["completed", "cancelled"];

export const statusOf = (booking) => booking?.status ?? "booked";
export const isClosed = (booking) => CLOSED_STATUSES.includes(statusOf(booking));

// A booking with no usable date sorts last rather than crashing the comparator.
const FAR_FUTURE = Number.MAX_SAFE_INTEGER;

export function bookingDateTime(booking) {
  if (!booking?.date) return null;
  const parsed = new Date(`${booking.date}T${booking.time || "00:00"}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

const timestamp = (booking) => bookingDateTime(booking)?.getTime() ?? FAR_FUTURE;

export function isUpcoming(booking, now = new Date()) {
  if (isClosed(booking)) return false;
  const when = bookingDateTime(booking);
  // Undated legacy rows are treated as still open rather than silently archived.
  return when ? when >= now : true;
}

export const SORTS = {
  soonest: {
    label: "Soonest first",
    compare: (a, b) => timestamp(a) - timestamp(b),
  },
  latest: {
    label: "Latest first",
    compare: (a, b) => timestamp(b) - timestamp(a),
  },
  recent: {
    label: "Recently added",
    compare: (a, b) =>
      new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime(),
  },
};

export const DEFAULT_FILTERS = {
  view: "upcoming", // upcoming | past | all
  status: "all",
  service: "all",
  query: "",
  sort: "soonest",
};

// Everything except `view` and `sort` — those are ways of looking at the list,
// not ways of narrowing it, so "Clear filters" leaves them alone.
export function hasActiveFilters(filters) {
  return (
    filters.status !== "all" ||
    filters.service !== "all" ||
    filters.query.trim() !== ""
  );
}

function matchesQuery(booking, query) {
  if (!query) return true;
  return [booking.name, booking.phone, booking.service]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export function filterBookings(bookings, filters = {}, now = new Date()) {
  const { view, status, service, query } = { ...DEFAULT_FILTERS, ...filters };
  const normalisedQuery = query.trim().toLowerCase();

  return bookings.filter((booking) => {
    const upcoming = isUpcoming(booking, now);
    if (view === "upcoming" && !upcoming) return false;
    if (view === "past" && upcoming) return false;
    if (status !== "all" && statusOf(booking) !== status) return false;
    if (service !== "all" && (booking.service ?? "General") !== service)
      return false;
    return matchesQuery(booking, normalisedQuery);
  });
}

export function sortBookings(bookings, sort = DEFAULT_FILTERS.sort) {
  const { compare } = SORTS[sort] ?? SORTS.soonest;
  return [...bookings].sort(compare);
}

export function countByView(bookings, now = new Date()) {
  let upcoming = 0;
  for (const booking of bookings) {
    if (isUpcoming(booking, now)) upcoming += 1;
  }
  return { upcoming, past: bookings.length - upcoming, all: bookings.length };
}
