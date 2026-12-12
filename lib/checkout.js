/** Client-side checkout validation. Returns { field: message } — empty means valid. */
export function validateCheckout(values) {
  const errors = {};
  const name = (values.name ?? "").trim();
  const email = (values.email ?? "").trim();
  const address = (values.address ?? "").trim();
  const postalCode = (values.postalCode ?? "").trim();
  const city = (values.city ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (address.length < 5) errors.address = "Please enter your street address.";
  // Swedish postal codes: three digits, optional space, two digits (123 45).
  if (!/^\d{3}\s?\d{2}$/.test(postalCode)) {
    errors.postalCode = "Use the Swedish format, e.g. 123 45.";
  }
  if (city.length < 2) errors.city = "Please enter your city.";
  return errors;
}

export function generateOrderNumber(random = Math.random) {
  const digits = Math.floor(100000 + random() * 900000);
  return `NS-${digits}`;
}
