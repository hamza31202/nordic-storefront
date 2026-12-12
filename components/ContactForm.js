"use client";

import { useState } from "react";
import { validateContact } from "@/lib/forms";

const fields = [
  { name: "name", label: "Your name", autoComplete: "name", placeholder: "Anna Andersson" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "anna@example.se" },
  { name: "subject", label: "Subject", placeholder: "Question about delivery" },
];

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="empty-state confirmation" role="status">
        <p className="confirmation-icon" aria-hidden="true">✓</p>
        <h2>Message received</h2>
        <p>
          Tack, {values.name.trim()}! In a real store we would reply to {values.email.trim()} within
          one business day. This is a demo form, so nothing was sent.
        </p>
        <button
          type="button"
          className="button"
          onClick={() => {
            setValues({ name: "", email: "", subject: "", message: "" });
            setSent(false);
          }}
        >
          Write another message
        </button>
      </div>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = ["name", "email", "subject", "message"].find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSent(true);
  }

  return (
    <form className="checkout-form contact-form" onSubmit={handleSubmit} noValidate>
      {fields.map((field) => (
        <div className="form-field" key={field.name}>
          <label htmlFor={`contact-${field.name}`}>{field.label}</label>
          <input
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type ?? "text"}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            value={values[field.name]}
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={errors[field.name] ? `contact-error-${field.name}` : undefined}
            onChange={(event) => {
              setValues((current) => ({ ...current, [field.name]: event.target.value }));
              setErrors((current) => ({ ...current, [field.name]: undefined }));
            }}
          />
          {errors[field.name] && (
            <p className="error" id={`contact-error-${field.name}`}>
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Hej! I have a question about…"
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-error-message" : undefined}
          onChange={(event) => {
            setValues((current) => ({ ...current, message: event.target.value }));
            setErrors((current) => ({ ...current, message: undefined }));
          }}
        />
        {errors.message && (
          <p className="error" id="contact-error-message">
            {errors.message}
          </p>
        )}
      </div>
      <button type="submit" className="button primary wide">
        Send message
      </button>
      <p className="hint">Demo form — your message is validated in the browser, not sent anywhere.</p>
    </form>
  );
}
