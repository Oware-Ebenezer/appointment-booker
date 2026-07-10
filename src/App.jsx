import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import BookingList from "./components/BookingList";
import BookingForm from "./components/BookingForm";
import Modal from "./components/Modal";
import Footer from "./components/Footer";

const STORAGE_KEY = "bookings";

function loadBookings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function createId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now());
}

function App() {
  const [bookings, setBookings] = useState(loadBookings);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch (error) {
      console.warn("Could not save bookings", error);
    }
  }, [bookings]);

  const setStatus = (id, status) =>
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );

  const handleBook = (payload) => {
    const id = createId();

    setBookings((prev) => [
      {
        id,
        ...payload,
        status: "booked",
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    setIsBookingOpen(false);
    toast.success(
      `Booked for ${payload.name} — ref ${id.slice(0, 8).toUpperCase()}`
    );
  };

  const handleCheckIn = (id) => {
    setStatus(id, "checked-in");
    toast.success("Checked in");
  };

  const handleComplete = (id) => {
    setStatus(id, "completed");
    toast.success("Marked as completed");
  };

  // Cancel and delete are both undoable, which is why neither one asks for
  // confirmation up front.
  const handleCancel = (id, opts = {}) => {
    const index = bookings.findIndex((booking) => booking.id === id);
    if (index === -1) return;
    const target = bookings[index];

    if (opts.remove) {
      setBookings((prev) => prev.filter((booking) => booking.id !== id));
      toast.success("Booking deleted", {
        action: {
          label: "Undo",
          onClick: () =>
            setBookings((prev) => {
              const next = [...prev];
              next.splice(index, 0, target);
              return next;
            }),
        },
      });
      return;
    }

    const previousStatus = target.status;
    setStatus(id, "cancelled");
    toast.success("Booking cancelled", {
      action: {
        label: "Undo",
        onClick: () => setStatus(id, previousStatus),
      },
    });
  };

  return (
    <>
      <Navbar onBookNow={() => setIsBookingOpen(true)} />

      {/* Offsets the fixed navbar so the hero doesn't slide under it. */}
      <main className="pt-16">
        <Hero />
        <Features />

        <section id="bookings" className="mx-auto my-12 max-w-4xl px-6">
          <h2 className="mb-4 text-2xl font-bold">Your bookings</h2>
          <BookingList
            bookings={bookings}
            onCancel={handleCancel}
            onCheckIn={handleCheckIn}
            onComplete={handleComplete}
          />
        </section>
      </main>

      <Footer />

      <Modal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        labelledBy="booking-form-title"
      >
        <BookingForm onBook={handleBook} />
      </Modal>

      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
