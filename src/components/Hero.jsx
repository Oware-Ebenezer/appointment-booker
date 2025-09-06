function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gray-50">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
        Book Appointments Seamlessly
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Save time by booking your appointments online. No more waiting on calls,
        schedules, reshedule, and manage everything with ease.
      </p>
      <button className="px-4 py-2 rounded-2xl text-white bg-blue-600 hover:bg-blue-700 active:scale-[.98] transition">
        Get Started
      </button>
    </section>
  );
}

export default Hero;
