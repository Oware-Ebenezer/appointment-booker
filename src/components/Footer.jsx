function Footer() {
  return (
    <footer className="mt-20 bg-[#091423] px-6 py-10 text-gray-300">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Appointment Booker
            </h2>
            <p className="text-gray-400">
              Seamless scheduling made simple. Manage your time, book with ease,
              and never miss an appointment again.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Quick links
            </h3>
            <ul className="space-y-1">
              <li>
                <a href="#features" className="hover:text-red-400">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-red-400">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#bookings" className="hover:text-red-400">
                  Bookings
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-red-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Get in touch
            </h3>
            <p>
              Email:{" "}
              <a
                href="mailto:nanaprestige71@gmail.com"
                className="hover:text-red-400"
              >
                nanaprestige71@gmail.com
              </a>
            </p>
            <p>Phone: +233 55 326 4083</p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          Copyright &copy; {new Date().getFullYear()} Appointment Booker. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
