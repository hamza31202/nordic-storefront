const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletter(email) {
  return EMAIL_PATTERN.test((email ?? "").trim())
    ? {}
    : { email: "Please enter a valid email address." };
}

export function validateContact(values) {
  const errors = {};
  if ((values.name ?? "").trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test((values.email ?? "").trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if ((values.subject ?? "").trim().length < 3) errors.subject = "Please add a short subject.";
  if ((values.message ?? "").trim().length < 10) {
    errors.message = "Please write a little more (at least 10 characters).";
  }
  return errors;
}
