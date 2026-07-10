import React from "react";
import { CalendarDays, Bell, Smartphone } from "lucide-react";

const features = [
  {
    title: "Easy Schedule",
    description:
      "Book appointments in just a few clicks with an intuitive interface.",
    icon: <CalendarDays className="w-12 h-12 text-red-600 mx-auto mb-4" />,
  },
  {
    title: "Reminders & Notification",
    description:
      "Get email or SMS reminders so you never miss an appointment.",
    icon: <Bell className="w-12 h-12 text-red-600 mx-auto mb-4" />,
  },
  {
    title: "Manage Anywhere",
    description: "Access and update your bookings from any device, anytime.",
    icon: <Smartphone className="w-12 h-12 text-red-600 mx-auto mb-4" />,
  },
];

function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-12">
        Why Choose Appointment Booker?
      </h2>
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="rounded-2xl shadow-lg p-6 bg-white text-center hover:bg-[#ff044f] hover:shadow-xl transition-all duration-300 group"
          >
            {React.cloneElement(feature.icon, {
              className:
                feature.icon.props.className +
                " transition-colors duration-300 group-hover:text-white",
            })}
            <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 group-hover:text-white">
              {feature.title}
            </h3>
            <p className="text-gray-600 transition-colors duration-300 group-hover:text-white">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Features;
