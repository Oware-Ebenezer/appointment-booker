import { useState } from "react";
import { nowHHMM, todayISO } from "../lib/date";
import { SERVICES } from "../lib/services";

const EMPTY_FORM = {
  name: "",
  date: "",
  time: "",
  service: "General",
  phone: "",
};

// `original` is the booking being edited, if any. A booking that already sits
// in the past stays valid as long as its date and time aren't touched —
// otherwise you couldn't correct a typo in yesterday's customer name.
function validate(form, original) {
  const errors = {};
  const today = todayISO();
  const dateUnchanged = original && form.date === original.date;
  const timeUnchanged = original && form.time === original.time;

  if (!form.name.trim()) {
    errors.name = "Enter the name for the booking.";
  }

  if (!form.date) {
    errors.date = "Choose a date.";
  } else if (form.date < today && !dateUnchanged) {
    errors.date = "Choose a date that hasn't passed.";
  }

  if (!form.time) {
    errors.time = "Choose a time.";
  } else if (form.date === today && form.time <= nowHHMM() && !timeUnchanged) {
    errors.time = "That time has already passed today.";
  }

  if (form.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number, or leave it blank.";
  }

  return errors;
}

const inputBase =
  "w-full px-4 py-2 border rounded-lg transition focus:outline-none focus:ring-2";
const inputOk = "border-gray-300 focus:ring-green-600";
const inputBad = "border-red-500 focus:ring-red-500";

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

function BookingForm({
  onSubmit,
  booking = null,
  title = "Book appointment",
  titleId = "booking-form-title",
  submitLabel = "Confirm booking",
}) {
  const [form, setForm] = useState(() =>
    booking
      ? {
          name: booking.name ?? "",
          date: booking.date ?? "",
          time: booking.time ?? "",
          service: booking.service ?? "General",
          phone: booking.phone ?? "",
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validate(form, booking);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({ ...form, name: form.name.trim(), phone: form.phone.trim() });
    if (!booking) setForm(EMPTY_FORM);
    setErrors({});
  };

  // An existing booking may sit in the past; don't let `min` lock its own date
  // out of the picker.
  const minDate =
    booking && booking.date < todayISO() ? booking.date : todayISO();

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h3 id={titleId} className="text-2xl font-bold text-gray-800">
        {title}
      </h3>

      <div>
        <label htmlFor="name" className="mb-1 block text-sm text-gray-700">
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Ama Mensah"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm text-gray-700">
          Phone number <span className="text-gray-400">(optional)</span>
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+233 55 000 0000"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={`${inputBase} ${errors.phone ? inputBad : inputOk}`}
        />
        <FieldError id="phone-error" message={errors.phone} />
      </div>

      <div>
        <label htmlFor="service" className="mb-1 block text-sm text-gray-700">
          Service
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className={`${inputBase} ${inputOk}`}
        >
          {SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="date" className="mb-1 block text-sm text-gray-700">
            Date
          </label>
          <input
            id="date"
            type="date"
            name="date"
            value={form.date}
            min={minDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={`${inputBase} ${errors.date ? inputBad : inputOk}`}
          />
          <FieldError id="date-error" message={errors.date} />
        </div>

        <div>
          <label htmlFor="time" className="mb-1 block text-sm text-gray-700">
            Time
          </label>
          <input
            id="time"
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "time-error" : undefined}
            className={`${inputBase} ${errors.time ? inputBad : inputOk}`}
          />
          <FieldError id="time-error" message={errors.time} />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-green-700 px-4 py-2 text-white transition hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 active:scale-95"
      >
        {submitLabel}
      </button>
    </form>
  );
}

export default BookingForm;
