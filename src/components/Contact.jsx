import { Mail, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  buildMailto,
  validateContact,
} from "../lib/contact";

const EMPTY = { name: "", email: "", message: "" };

const inputBase =
  "w-full px-4 py-2 border rounded-lg transition focus:outline-none focus:ring-2";
const inputOk = "border-gray-300 focus:ring-blue-500";
const inputBad = "border-red-500 focus:ring-red-500";

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateContact(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    // Hand off to the user's mail client. No backend needed yet.
    window.location.href = buildMailto(form);
    toast.success("Opening your email app to send the message…");
    setForm(EMPTY);
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-3xl font-bold text-gray-800">Get in touch</h2>
          <p className="mb-8 text-gray-600">
            Questions about a booking or a plan? Send a message and we’ll get
            back to you.
          </p>

          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-700 hover:text-blue-600">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <a
                href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                className="text-gray-700 hover:text-blue-600"
              >
                {CONTACT_PHONE}
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-sm text-gray-700">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1 block text-sm text-gray-700">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block text-sm text-gray-700">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className={`${inputBase} ${errors.message ? inputBad : inputOk}`}
            />
            <FieldError id="contact-message-error" message={errors.message} />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-95"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
