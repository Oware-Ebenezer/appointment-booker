import { CheckCircle, Pencil, Trash2, UserCheck, XCircle } from "lucide-react";
import { isClosed } from "../hooks/useBookings";

const STATUS_STYLES = {
  booked: "bg-yellow-100 text-yellow-800",
  "checked-in": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const actionButton =
  "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50";

function BookingList({
  bookings = [],
  onEdit,
  onCancel,
  onCheckIn,
  onComplete,
}) {
  if (!bookings || bookings.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
        No bookings yet. Choose “Book now” to add the first one.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => {
        const status = booking.status ?? "booked";
        const closed = isClosed(booking);

        return (
          <li
            key={booking.id}
            className="flex flex-col gap-3 rounded-lg border p-4 shadow-sm md:flex-row md:items-center md:justify-between"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <h3 className="truncate font-semibold text-gray-800">
                  {booking.name}
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-sm ${
                    STATUS_STYLES[status] ?? "bg-gray-100 text-gray-800"
                  }`}
                >
                  {status.replace("-", " ")}
                </span>
              </div>
              <p className="text-gray-600">
                {booking.service ?? "General"} — {booking.date} at{" "}
                {booking.time}
              </p>
              {booking.phone && (
                <p className="text-sm text-gray-500">Phone: {booking.phone}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onEdit?.(booking.id)}
                disabled={closed}
                aria-label={`Edit booking for ${booking.name}`}
                className={actionButton}
              >
                <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
              </button>

              <button
                type="button"
                onClick={() => onCheckIn?.(booking.id)}
                disabled={status === "checked-in" || closed}
                aria-label={`Check in ${booking.name}`}
                className={actionButton}
              >
                <UserCheck className="h-4 w-4" aria-hidden="true" /> Check in
              </button>

              <button
                type="button"
                onClick={() => onComplete?.(booking.id)}
                disabled={closed}
                aria-label={`Mark ${booking.name} as completed`}
                className={actionButton}
              >
                <CheckCircle className="h-4 w-4" aria-hidden="true" /> Complete
              </button>

              <button
                type="button"
                onClick={() => onCancel?.(booking.id)}
                disabled={closed}
                aria-label={`Cancel booking for ${booking.name}`}
                className={`${actionButton} text-red-600`}
              >
                <XCircle className="h-4 w-4" aria-hidden="true" /> Cancel
              </button>

              <button
                type="button"
                onClick={() => onCancel?.(booking.id, { remove: true })}
                aria-label={`Delete booking for ${booking.name}`}
                title="Delete booking"
                className={`${actionButton} text-red-600`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default BookingList;
