"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (!emailPattern.test(email)) {
      setError("Please enter a valid business email.");
      return;
    }

    setError("");
    setSubmitted(true);
    form.reset();
  }

  if (submitted) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-[2rem] bg-white p-8 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-mint text-brand">
          <CheckCircle2 size={28} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">
          Demo request received
        </h3>
        <p className="mt-2 max-w-sm leading-6 text-ink/55">
          This is a portfolio demo, so no data was sent. The validation and
          confirmation flow are working as intended.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-brand-dark underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Your name
          <input
            name="name"
            type="text"
            placeholder="Alex Morgan"
            className="h-12 rounded-xl border border-ink/12 bg-cream/60 px-4 font-normal outline-none transition placeholder:text-ink/30 focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Business email
          <input
            name="email"
            type="email"
            placeholder="alex@restaurant.com"
            className="h-12 rounded-xl border border-ink/12 bg-cream/60 px-4 font-normal outline-none transition placeholder:text-ink/30 focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-ink">
        Business type
        <select
          name="business"
          defaultValue=""
          className="h-12 rounded-xl border border-ink/12 bg-cream/60 px-4 font-normal text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"
        >
          <option value="" disabled>
            Select your business
          </option>
          <option>Restaurant</option>
          <option>Cafe</option>
          <option>Delivery / dark kitchen</option>
          <option>Multi-location group</option>
          <option>Other food business</option>
        </select>
      </label>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-ink">
        What would you like to automate?
        <textarea
          name="message"
          rows={4}
          placeholder="Orders, table reservations, FAQs..."
          className="resize-none rounded-xl border border-ink/12 bg-cream/60 p-4 font-normal outline-none transition placeholder:text-ink/30 focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </label>
      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
      >
        Request my demo <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="mt-4 text-center text-xs leading-5 text-ink/40">
        Demo form only. No personal data is stored or transmitted.
      </p>
    </form>
  );
}
