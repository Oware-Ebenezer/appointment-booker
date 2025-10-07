import { useEffect, useState } from "react";
import Features from "./components/Features";
import Footer from "./components/Footer";
import BookingForm from "./components/BookingForm";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { Toaster, toast } from "sonner";
import Modal from "./components/Modal";
import BookingList from "./components/BookingList";

function App() {
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem("bookings");
    try {
      return savedBookings ? JSON.parse(savedBookings) : [];
    } catch {
      return [];
    }
  });

  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("bookings", JSON.stringify(bookings));
    } catch (error) {
      console.warn("Could not save bookings", error);
    }
  }, [bookings]);

  const handleBook = (payload) => {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now());

    const newBooking = {
      id,
      ...payload,
      status: "booked",
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setTimeout(() => {
      toast.success(
        `Booking confirmed for ${payload.name} - ref: ${id.slice(0, 8)}}`
      );
    }, 3000);

    setIsBookingOpen(false);
  };

  const handleCancel = (id, opts = {}) => {
    if (opts.remove) {
      setBookings((prev) => prev.filter((bookings) => bookings.id !== id));
      toast.success("Booking removed");
      return;
    }
    setBookings((prev) =>
      prev.map((bookings) =>
        bookings.id === id ? { ...bookings, status: "cancelled" } : bookings
      )
    );
    toast.success("Booking cancelled");
  };

  const handleCheckIn = (id) => {
    setBookings((prev) =>
      prev.map((bookings) =>
        bookings.id === id ? { ...bookings, status: "checked-in" } : bookings
      )
    );
    toast.success("Booking checked in");
  };

  const handleComplete = (id) => {
    setBookings((prev) =>
      prev.map((bookings) =>
        bookings.id === id ? { ...bookings, status: "completed" } : bookings
      )
    );
    toast.success("Booking completed");
  };

  return (
    <>
      <Navbar onBookNow={() => setIsBookingOpen(true)} />
      <Hero />
      <Features />

      <section id="bookings" className="max-w-4xl mx-auto my-12 px-6">
        <h2 className="text-2xl font-bold mb-4">Upcoming Booking</h2>
        <BookingList
          bookings={bookings}
          onCancel={handleCancel}
          onCheckIn={handleCheckIn}
          onComplete={handleComplete}
        />
      </section>
      <Footer />

      <Modal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)}>
        <BookingForm onBook={handleBook} />
      </Modal>
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
