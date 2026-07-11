import { Search, X } from "lucide-react";
import { SORTS, STATUSES } from "../lib/bookings";
import { SERVICES } from "../lib/services";

const VIEWS = [
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "all", label: "All" },
];

const control =
  "rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

function BookingFilters({
  filters,
  counts,
  isFiltered,
  onChange,
  onClear,
  resultCount,
}) {
  return (
    <div className="mb-6 space-y-4">
      <div
        role="tablist"
        aria-label="Which bookings to show"
        className="flex gap-1 rounded-xl bg-gray-100 p-1"
      >
        {VIEWS.map((view) => {
          const selected = filters.view === view.value;
          return (
            <button
              key={view.value}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => onChange("view", view.value)}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                selected
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {view.label}
              <span className="ml-2 text-gray-400">{counts[view.value]}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="mb-1 block text-sm text-gray-700">
            Search
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              id="search"
              type="search"
              value={filters.query}
              onChange={(e) => onChange("query", e.target.value)}
              placeholder="Name, phone, or service"
              className={`${control} w-full pl-9`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="status" className="mb-1 block text-sm text-gray-700">
            Status
          </label>
          <select
            id="status"
            value={filters.status}
            onChange={(e) => onChange("status", e.target.value)}
            className={control}
          >
            <option value="all">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status.replace("-", " ")}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="service" className="mb-1 block text-sm text-gray-700">
            Service
          </label>
          <select
            id="service"
            value={filters.service}
            onChange={(e) => onChange("service", e.target.value)}
            className={control}
          >
            <option value="all">All services</option>
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort" className="mb-1 block text-sm text-gray-700">
            Sort
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => onChange("sort", e.target.value)}
            className={control}
          >
            {Object.entries(SORTS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        {/* Announced to screen readers as results change. */}
        <p aria-live="polite">
          {resultCount} {resultCount === 1 ? "booking" : "bookings"}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-blue-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingFilters;
