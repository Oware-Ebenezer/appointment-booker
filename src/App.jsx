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

  const handleBook = (booking) => {
    setBookings([...bookings, booking]);
    setTimeout(() => {
      toast.success(
        `Booking confirmed for ${booking.name} on ${booking.date} at ${booking.time}`
      );
    }, 3000);

    setIsBookingOpen(false);
  };
  return (
    <>
      <Navbar onBookNow={() => setIsBookingOpen(true)} />
      <Hero />
      <Features />
      <Footer />

      <Modal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)}>
        <BookingForm onBook={handleBook} />
      </Modal>
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
