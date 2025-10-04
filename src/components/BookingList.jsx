import React from "react";
import { CheckCircle, UserCheck, XCircle, Trash2 } from "lucide-react";

function BookingList({ bookings = [], onCancel, onCheckIn, onComplete }) {
  if (bookings.length === 0 || !bookings) {
    return <p>No bookings yet. Be the early bird...</p>;
  }
  const statusBadge = (status) => {
    switch (status) {
      case "booked":
        return "bg-yello-100 text-white";
      case "checked-in":
        return "bg-blue-200 text-white";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  return (
    <ul className="space-y-3">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="p-4 border rounded-lg shadow-sm flex flex-col md:flex-row md:items-center md:justify-between"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-gray-800 truncate">
                {booking.name}
              </h3>
              <span
                className={`text-sm px-2 py-0.5 rounded-full ${statusBadge(
                  booking.status
                )}`}
              >
                {booking.status.replace("-", " ")}
              </span>
            </div>
            <p>
              {booking.service ?? "General"} - {booking.date} at {booking.time}
            </p>
            {booking.phone && (
              <p className="text-sm text-gray-500">Phone: {booking.phone}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {/* Checking In Button */}
            <button
              onClick={() => onCheckIn?.(booking.id)}
              disabled={
                booking.status === "checked-in" ||
                booking.status === "completed" ||
                booking.status === "cancelled"
              }
              aria-label={`Check in ${booking.name}`}
              className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border hover:shadow-sm disabled:opacity-50"
            >
              <UserCheck className="w-4 h-4" /> Check in
            </button>
            {/* Completing Button */}
            <button
              onClick={() => onComplete?.(booking.id)}
              disabled={
                booking.status === "completed" || booking.status === "cancelled"
              }
              aria-label={`Mark ${booking.name} as completed`}
              className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border hover:shadow-sm disabled:opacity-50"
            >
              <CheckCircle className="w-4 h-4" />
              Complete
            </button>
            {/* Cancelling Button */}
            <button
              onClick={() => {
                if (
                  confirm(
                    `Cancel booking for ${booking.name} on ${booking.date} at ${booking.time}?`
                  )
                ) {
                  onCancel?.(booking.id);
                }
              }}
              disabled={
                booking.status === "completed" || booking.status === "cancelled"
              }
              aria-label={`Cancel booking for ${booking.name}`}
              className="inline-flex items-center gap-2 text-sm text-red-500 px-3 py-2 rounded-lg border hover:shadow-sm disabled:opacity-50"
            >
              <XCircle className="w-4 h-4" />
              Cancel
            </button>

            {/* Deleting Button */}
            <button
              onClick={() => {
                if (confirm(`Permanently remove this booking?`)) {
                  onCancel?.(booking.id, { remove: true });
                }
              }}
              aria-label="Delete booking"
              title="Delete booking"
              className="inline-flex items-center gap-2 text-sm text-red-500 px-3 py-2 rounded-lg border hover:shadow-sm"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default BookingList;
