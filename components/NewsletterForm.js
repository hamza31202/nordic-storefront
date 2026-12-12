"use client";

import { useId, useState } from "react";
import { validateNewsletter } from "@/lib/forms";

export default function NewsletterForm({ compact = false }) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const errors = validateNewsletter(email);
    if (errors.email) {
      setError(errors.email);
      document.getElementById(inputId)?.focus();
      return;
    }
    setError(null);
    setDone(true);
  }

  if (done) {
    return (
      <p className="success" role="status">
        Tack! You are on the list — demo signup, no email was actually sent.
      </p>
    );
  }

  return (
    <form className={`newsletter-form${compact ? " compact" : ""}`} onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId}>Email address</label>
      <div className="newsletter-row">
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="you@example.se"
          value={email}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(null);
          }}
        />
        <button type="submit" className="button primary">
          Join
        </button>
      </div>
      {error && (
        <p className="error" id={`${inputId}-error`}>
          {error}
        </p>
      )}
      <p className="hint">One thoughtful email a month. Demo form — nothing is stored or sent.</p>
    </form>
  );
}
