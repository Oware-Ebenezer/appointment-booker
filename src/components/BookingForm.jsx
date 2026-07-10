import { useState } from "react";

const SERVICES = ["General", "Consultation", "Haircut", "Phone Repair"];

const EMPTY_FORM = {
  name: "",
  date: "",
  time: "",
  service: "General",
  phone: "",
};

// Local calendar date as YYYY-MM-DD. Avoids toISOString(), which shifts to UTC
// and can hand back "yesterday" for anyone west of Greenwich.
function todayISO() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Enter the name for the booking.";
  }

  if (!form.date) {
    errors.date = "Choose a date.";
  } else if (form.date < todayISO()) {
    errors.date = "Choose a date that hasn't passed.";
  }

  if (!form.time) {
    errors.time = "Choose a time.";
  } else if (form.date === todayISO()) {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;
    if (form.time <= currentTime) {
      errors.time = "That time has already passed today.";
    }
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

function BookingForm({ onBook }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // Clear the error for this field as soon as the user starts correcting it.
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onBook({ ...form, name: form.name.trim(), phone: form.phone.trim() });
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h3 id="booking-form-title" className="text-2xl font-bold text-gray-800">
        Book appointment
      </h3>

      <div>
        <label htmlFor="name" className="block mb-1 text-sm text-gray-700">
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
        <label htmlFor="phone" className="block mb-1 text-sm text-gray-700">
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
        <label htmlFor="service" className="block mb-1 text-sm text-gray-700">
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
          <label htmlFor="date" className="block mb-1 text-sm text-gray-700">
            Date
          </label>
          <input
            id="date"
            type="date"
            name="date"
            value={form.date}
            min={todayISO()}
            onChange={handleChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={`${inputBase} ${errors.date ? inputBad : inputOk}`}
          />
          <FieldError id="date-error" message={errors.date} />
        </div>

        <div>
          <label htmlFor="time" className="block mb-1 text-sm text-gray-700">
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
        className="w-full px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 transition active:scale-95"
      >
        Confirm booking
      </button>
    </form>
  );
}

export default BookingForm;
