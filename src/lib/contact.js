// Where contact-form messages go. Kept in one place so the switch from a
// mailto: handoff to a real API endpoint is a one-line change here.
export const CONTACT_EMAIL = "nanaprestige71@gmail.com";
export const CONTACT_PHONE = "+233 55 326 4083";

export function validateContact(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please tell us your name.";
  if (!form.email.trim()) {
    errors.email = "We need an email to reply to.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "That email doesn't look right.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "A little more detail, please (10+ characters).";
  }
  return errors;
}

// Builds a mailto: link with subject and body prefilled. Works with no
// backend; later, replace the caller with a POST to your API.
export function buildMailto(form) {
  const subject = `Website enquiry from ${form.name.trim()}`;
  const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
