import { useState } from "react";

function BookingForm({ onBook }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.time) {
      onBook(form);
      setForm({ name: "", date: "", time: "" });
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
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
      />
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
