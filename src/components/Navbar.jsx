import { Menu, X } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#bookings", label: "Bookings" },
  { href: "#contact", label: "Contact" },
];

function Navbar({ onBookNow }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookNow = () => {
    setIsOpen(false);
    onBookNow();
  };

  return (
    <nav className="fixed left-0 top-0 z-40 w-full bg-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-2xl font-bold text-black">
          Appointment Booker
        </a>

        <div className="hidden items-center space-x-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-700 transition hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookNow}
            className="rounded-2xl bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 active:scale-[.98]"
          >
            Book now
          </button>
        </div>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="space-y-4 bg-white px-6 py-4 shadow-lg md:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookNow}
            className="w-full rounded-2xl bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 active:scale-[.98]"
          >
            Book now
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
