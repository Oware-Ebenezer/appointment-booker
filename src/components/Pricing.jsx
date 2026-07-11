import { Check } from "lucide-react";
import { PLANS } from "../lib/plans";

function Pricing({ onChoosePlan }) {
  return (
    <section id="pricing" className="bg-gray-200 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center text-3xl font-bold text-gray-800">
          Simple pricing
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Start free and upgrade when your diary fills up. No card required to
          begin.
        </p>

        <div className="grid items-start gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex h-full flex-col rounded-2xl bg-white p-8 shadow-lg transition hover:shadow-xl ${
                plan.featured ? "ring-2 ring-[#ff044f]" : ""
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ff044f] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}

              <h3 className="text-xl font-semibold text-gray-800">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{plan.tagline}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                {plan.cadence && (
                  <span className="text-gray-500">{plan.cadence}</span>
                )}
              </p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600"
                      aria-hidden="true"
                    />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onChoosePlan?.(plan.id)}
                className={`mt-8 w-full rounded-2xl px-4 py-3 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[.98] ${
                  plan.featured
                    ? "bg-[#ff044f] text-white hover:bg-[#d80340] focus-visible:ring-[#ff044f]"
                    : "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          Prices are indicative — payments aren’t live yet. Choosing a plan
          opens the booking form.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
