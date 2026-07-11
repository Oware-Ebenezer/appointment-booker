// Presentational pricing tiers. There's no payment backend yet, so a plan's
// CTA opens the booking form rather than a checkout — booking a slot, not
// taking money. When billing exists, give each plan a priceId and swap the
// CTA for a checkout call.
export const PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: "Free",
    cadence: "",
    tagline: "For trying things out.",
    features: [
      "Up to 5 bookings a month",
      "Email reminders",
      "Manage on any device",
    ],
    cta: "Start booking",
    featured: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "GH₵120",
    cadence: "/month",
    tagline: "For busy solo professionals.",
    features: [
      "Unlimited bookings",
      "Email & SMS reminders",
      "Filtering, search & history",
      "Priority support",
    ],
    cta: "Choose Pro",
    featured: true,
  },
  {
    id: "team",
    name: "Team",
    price: "GH₵300",
    cadence: "/month",
    tagline: "For a shop with several staff.",
    features: [
      "Everything in Pro",
      "Up to 10 staff calendars",
      "Shared booking dashboard",
      "Reporting",
    ],
    cta: "Choose Team",
    featured: false,
  },
];
