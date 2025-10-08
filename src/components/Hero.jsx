import { Typewriter } from "react-simple-typewriter";

function Hero() {
  const handleScroll = () => {
    const section = document.getElementById("features");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gray-200">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
        <Typewriter
          words={[
            "Book Appointments Seamlessly",
            "Manage Your Schedule Easily",
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Save time by booking your appointments online. No more waiting on calls,
        schedules, reschedule, and manage everything with ease.
      </p>
      <button
        onClick={handleScroll}
        className="px-6 py-3 rounded-2xl text-white bg-blue-600 hover:bg-blue-700 active:scale-[.98] transition"
      >
        Get Started
      </button>
    </section>
  );
}

export default Hero;
