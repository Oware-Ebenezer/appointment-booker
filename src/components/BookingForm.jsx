import { useState } from "react";

function BookingForm({ onBook }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    service: "General",
    phone: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name || form.date || form.time) {
      onBook(form);
      setForm({ name: "", date: "", time: "", service: "General", phone: "" });
    }
    if (!form.name || !form.date || !form.time) {
      //Inline validation not an alert
      return <span className="text-red-500">Please fill all fields</span>;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-2xl font-bold text-gray-800">Book Appointment</h3>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Please enter your name"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-green-600"
      />
      <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number (optional)"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-green-600"
      />

      <select
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-0 focus:ring-2 focus:ring-green-600"
        name="service"
        value={form.service}
        onChange={handleChange}
      >
        <option>General</option>
        <option value="Consultation">Consultation</option>
        <option value="Haircut">Haircut</option>
        <option value="Phone-repair">Phone Repair</option>
      </select>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          placeholder="Please enter your name"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition active:scale-95"
      >
        Confirm booking
      </button>
    </form>
  );
}

export default BookingForm;
