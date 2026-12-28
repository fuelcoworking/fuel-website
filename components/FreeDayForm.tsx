"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitFreeDay, type FreeDayState } from "@/app/actions/free-day";
import { addDays, MAX_DAYS_AHEAD, todayLocal } from "@/lib/free-day";

const initialState: FreeDayState = { success: false, error: null };

const fieldClass =
  "font-body mt-2 w-full rounded-md border border-dark/15 bg-white px-3.5 py-2.5 text-[15px] text-dark outline-none transition-colors placeholder:text-dark/35 focus:border-primary md:text-base";

const labelClass =
  "font-display text-xs font-medium uppercase tracking-wide text-dark/70";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="font-display mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-[15px] font-bold text-cream transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Claim my free day"}
      {!pending && <span aria-hidden>→</span>}
    </button>
  );
}

export default function FreeDayForm() {
  const [state, formAction] = useFormState(submitFreeDay, initialState);
  const minDate = todayLocal();
  const maxDate = addDays(minDate, MAX_DAYS_AHEAD);

  if (state.success) {
    return (
      <div className="rounded-xl border border-primary/20 bg-white p-6 lg:p-8">
        <p className="font-display text-xl font-bold text-dark">
          You&apos;re confirmed{state.visitDate ? ` for ${state.visitDate}` : ""}.
        </p>
        <p className="font-body mt-3 text-[15px] leading-relaxed text-dark/75 md:text-base">
          {state.automated
            ? "Check your inbox for a confirmation and calendar invite. On the morning of your visit, we'll email you a link to set up your access for the day."
            : "Check your inbox for a confirmation. Our team will email your access details before your visit."}{" "}
          Your next idea takes off from here.
        </p>
      </div>
    );
  }

  if (state.mailto) {
    return (
      <div className="rounded-xl border border-primary/20 bg-white p-6 lg:p-8">
        <p className="font-display text-xl font-bold text-dark">
          One last step
        </p>
        <p className="font-body mt-3 text-[15px] leading-relaxed text-dark/75 md:text-base">
          Your details are ready to go. Click below to send them to our team and
          we&apos;ll set up your free day.
        </p>
        <a
          href={state.mailto}
          className="font-display mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-[15px] font-bold text-cream transition-opacity hover:opacity-90"
        >
          Send my request <span aria-hidden>→</span>
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-xl border border-dark/10 bg-white p-6 lg:p-8">
      {state.error && (
        <p
          role="alert"
          className="font-body mb-5 rounded-lg bg-primary/10 px-4 py-3 text-sm text-dark"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="First & last name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company / team
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Optional"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="preferredDate" className={labelClass}>
            Day you&apos;ll visit *
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            min={minDate}
            max={maxDate}
            suppressHydrationWarning
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="notes" className={labelClass}>
          Anything we should know?
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="What you do, what you're looking for, questions…"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <SubmitButton />
    </form>
  );
}
