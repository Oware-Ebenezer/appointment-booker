function Footer() {
  return (
    <footer className="bg-[#091423] text-gray-300 py-10 px-6 mt-20">
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold text-white">Appointment Booker</h2>
          <p className="text-gray-400">
            Seamless scheduling made simple. Manage your time, book with ease,
            and never miss an appointment again
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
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
              <a href="#contact" className="hover:text-red-400">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Get in Touch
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
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
           Copyright &copy;{new Date().getFullYear()} Appointment Booker. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
export default Footer;
