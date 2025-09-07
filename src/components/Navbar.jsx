import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar({ onBookNow }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-blue-600">
          Appointment Booker
        </a>

        <div className="hidden md:flex space-x-8 items-center">
          <a
            href="#features"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Pricing
          </a>
          <a
            href="#contact"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Contact
          </a>
          <button
            onClick={onBookNow}
            className="px-4 py-2 rounded-2xl text-white bg-blue-600 hover:bg-blue-700 active:scale-[.98] transition"
          >
            Book Now
          </button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
          <a
            href="#features"
            className="block text-gray-700 hover:text-blue-600"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-gray-700 hover:text-blue-600"
          >
            Pricing
          </a>
          <a
            href="#contact"
            className="block text-gray-700 hover:text-blue-600"
          >
            Contact
          </a>
          <button className="w-full px-4 py-2 rounded-2xl text-white bg-blue-600 hover:bg-blue-700 active:scale-[.98] transition">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
