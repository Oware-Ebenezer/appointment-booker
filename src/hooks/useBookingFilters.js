import { useCallback, useMemo, useState } from "react";
import {
  DEFAULT_FILTERS,
  countByView,
  filterBookings,
  hasActiveFilters,
  sortBookings,
} from "../lib/bookings";

// Past bookings read most naturally newest-first; upcoming ones soonest-first.
const SORT_FOR_VIEW = { upcoming: "soonest", past: "latest", all: "soonest" };

export function useBookingFilters(bookings) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      // Switching view flips the sensible default sort with it.
      if (key === "view") next.sort = SORT_FOR_VIEW[value] ?? prev.sort;
      return next;
    });
  }, []);

  // Clearing narrows only — the chosen view and sort survive.
  const clearFilters = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      status: DEFAULT_FILTERS.status,
      service: DEFAULT_FILTERS.service,
      query: DEFAULT_FILTERS.query,
    }));
  }, []);

  // `now` is captured per recompute, so a booking crosses from Upcoming to Past
  // on the next render after its time passes, not on a timer.
  const { visible, counts } = useMemo(() => {
    const now = new Date();
    return {
      visible: sortBookings(filterBookings(bookings, filters, now), filters.sort),
      counts: countByView(bookings, now),
    };
  }, [bookings, filters]);

  return {
    filters,
    setFilter,
    clearFilters,
    visible,
    counts,
    isFiltered: hasActiveFilters(filters),
  };
}
