import { useState } from "react";
import { Toaster, toast } from "sonner";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import BookingsSection from "./components/BookingsSection";
import BookingForm from "./components/BookingForm";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import { useBookings } from "./hooks/useBookings";

const FORM_TITLE_ID = "booking-form-title";
const CLOSED = { mode: null, id: null };

function App() {
  const {
    bookings,
    getBooking,
    indexOf,
    addBooking,
    updateBooking,
    setStatus,
    removeBooking,
    restoreBooking,
  } = useBookings();

  const [dialog, setDialog] = useState(CLOSED);
  const editing = dialog.mode === "edit" ? getBooking(dialog.id) : null;

  const closeDialog = () => setDialog(CLOSED);
  const openCreate = () => setDialog({ mode: "create", id: null });

  const handleCreate = (payload) => {
    const booking = addBooking(payload);
    closeDialog();
    toast.success(
      `Booked for ${booking.name} — ref ${booking.id.slice(0, 8).toUpperCase()}`
    );
  };

  const handleSaveEdit = (payload) => {
    const before = getBooking(dialog.id);
    if (!before) return closeDialog();

    const { id } = before;
    const rescheduled =
      before.date !== payload.date || before.time !== payload.time;

    updateBooking(id, payload);
    closeDialog();

    toast.success(rescheduled ? "Booking rescheduled" : "Booking updated", {
      action: {
        label: "Undo",
        onClick: () =>
          updateBooking(id, {
            name: before.name,
            date: before.date,
            time: before.time,
            service: before.service,
            phone: before.phone,
          }),
      },
    });
  };

  const handleCheckIn = (id) => {
    setStatus(id, "checked-in");
    toast.success("Checked in");
  };

  const handleComplete = (id) => {
    setStatus(id, "completed");
    toast.success("Marked as completed");
  };

  // Cancel and delete are both undoable, which is why neither asks for
  // confirmation up front.
  const handleCancel = (id, opts = {}) => {
    const target = getBooking(id);
    if (!target) return;

    if (opts.remove) {
      const index = indexOf(id);
      removeBooking(id);
      toast.success("Booking deleted", {
        action: { label: "Undo", onClick: () => restoreBooking(target, index) },
      });
      return;
    }

    const previousStatus = target.status;
    setStatus(id, "cancelled");
    toast.success("Booking cancelled", {
      action: { label: "Undo", onClick: () => setStatus(id, previousStatus) },
    });
  };

  return (
    <>
      <Navbar onBookNow={openCreate} />

      {/* Offsets the fixed navbar so the hero doesn't slide under it. */}
      <main className="pt-16">
        <Hero />
        <Features />
        <Pricing onChoosePlan={openCreate} />

        <BookingsSection
          bookings={bookings}
          onBookNow={openCreate}
          onEdit={(id) => setDialog({ mode: "edit", id })}
          onCancel={handleCancel}
          onCheckIn={handleCheckIn}
          onComplete={handleComplete}
        />

        <Contact />
      </main>

      <Footer />

      <Modal
        isOpen={dialog.mode === "create" || Boolean(editing)}
        onClose={closeDialog}
        labelledBy={FORM_TITLE_ID}
      >
        {editing ? (
          <BookingForm
            // Remount when switching between bookings, so the form's initial
            // state is rebuilt from the booking being edited.
            key={editing.id}
            booking={editing}
            titleId={FORM_TITLE_ID}
            title="Edit booking"
            submitLabel="Save changes"
            onSubmit={handleSaveEdit}
          />
        ) : (
          <BookingForm titleId={FORM_TITLE_ID} onSubmit={handleCreate} />
        )}
      </Modal>

      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
