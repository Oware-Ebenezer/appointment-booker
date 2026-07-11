import { useCallback, useEffect, useMemo, useReducer } from "react";
import { bookingsStore, createId } from "../lib/bookingsStore";

export const OPEN_STATUSES = ["booked", "checked-in"];
export const CLOSED_STATUSES = ["completed", "cancelled"];

export const isClosed = (booking) =>
  CLOSED_STATUSES.includes(booking?.status ?? "booked");

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.booking, ...state];

    case "update":
      return state.map((booking) =>
        booking.id === action.id
          ? { ...booking, ...action.changes, updatedAt: action.at }
          : booking
      );

    case "remove":
      return state.filter((booking) => booking.id !== action.id);

    // Used by undo, to put a deleted booking back where it was.
    case "insertAt": {
      const next = [...state];
      next.splice(Math.min(action.index, next.length), 0, action.booking);
      return next;
    }

    default:
      throw new Error(`useBookings: unknown action "${action.type}"`);
  }
}

export function useBookings() {
  const [bookings, dispatch] = useReducer(reducer, undefined, () =>
    bookingsStore.load()
  );

  useEffect(() => {
    bookingsStore.save(bookings);
  }, [bookings]);

  const addBooking = useCallback((payload) => {
    const booking = {
      id: createId(),
      ...payload,
      status: "booked",
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: "add", booking });
    return booking;
  }, []);

  const updateBooking = useCallback((id, changes) => {
    dispatch({ type: "update", id, changes, at: new Date().toISOString() });
  }, []);

  const setStatus = useCallback(
    (id, status) => {
      updateBooking(id, { status });
    },
    [updateBooking]
  );

  const removeBooking = useCallback((id) => {
    dispatch({ type: "remove", id });
  }, []);

  const restoreBooking = useCallback((booking, index) => {
    dispatch({ type: "insertAt", booking, index });
  }, []);

  const getBooking = useCallback(
    (id) => bookings.find((booking) => booking.id === id),
    [bookings]
  );

  const indexOf = useCallback(
    (id) => bookings.findIndex((booking) => booking.id === id),
    [bookings]
  );

  const counts = useMemo(
    () =>
      bookings.reduce((acc, booking) => {
        const status = booking.status ?? "booked";
        acc[status] = (acc[status] ?? 0) + 1;
        return acc;
      }, {}),
    [bookings]
  );

  return {
    bookings,
    counts,
    getBooking,
    indexOf,
    addBooking,
    updateBooking,
    setStatus,
    removeBooking,
    restoreBooking,
  };
}
