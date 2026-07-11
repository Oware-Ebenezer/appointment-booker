import BookingFilters from "./BookingFilters";
import BookingList from "./BookingList";
import { useBookingFilters } from "../hooks/useBookingFilters";

const EMPTY_BY_VIEW = {
  upcoming: "Nothing coming up. Book an appointment to fill the diary.",
  past: "No past bookings yet.",
  all: "No bookings yet.",
};

function Placeholder({ children }) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
      {children}
    </div>
  );
}

function BookingsSection({ bookings, onBookNow, ...handlers }) {
  const { filters, setFilter, clearFilters, visible, counts, isFiltered } =
    useBookingFilters(bookings);

  return (
    <section id="bookings" className="mx-auto my-12 max-w-4xl px-6">
      <h2 className="mb-4 text-2xl font-bold text-gray-800">Your bookings</h2>

      {bookings.length === 0 ? (
        <Placeholder>
          <p>No bookings yet.</p>
          <button
            type="button"
            onClick={onBookNow}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-[.98]"
          >
            Book the first one
          </button>
        </Placeholder>
      ) : (
        <>
          <BookingFilters
            filters={filters}
            counts={counts}
            isFiltered={isFiltered}
            onChange={setFilter}
            onClear={clearFilters}
            resultCount={visible.length}
          />

          {visible.length === 0 ? (
            <Placeholder>
              {isFiltered ? (
                <>
                  <p>No bookings match these filters.</p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-3 text-blue-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    Clear filters
                  </button>
                </>
              ) : (
                <p>{EMPTY_BY_VIEW[filters.view]}</p>
              )}
            </Placeholder>
          ) : (
            <BookingList bookings={visible} {...handlers} />
          )}
        </>
      )}
    </section>
  );
}

export default BookingsSection;
