"use client";

import { useState } from "react";
import { Check, Loader, Star, X } from "lucide-react";

export type FeedbackSource = "post_download" | "nav_button";

export default function FeedbackModal({
  open,
  onClose,
  source,
  email,
}: {
  open: boolean;
  onClose: () => void;
  source: FeedbackSource;
  /** Prefilled when known (e.g. signed-in user) — not shown as an input. */
  email?: string;
}) {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (!open) return null;

  function reset() {
    setRating(0);
    setMessage("");
    setState("idle");
  }

  function handleClose() {
    onClose();
    // Delay so the closing user doesn't see the form flash back to blank.
    window.setTimeout(reset, 200);
  }

  async function submit() {
    if (rating === 0) return;
    setState("sending");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rating,
          message: message.trim(),
          email,
          source,
          page: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setState("sent");
      window.setTimeout(handleClose, 1500);
    } catch {
      setState("error");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-title"
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-navy/40 px-4 py-10 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="my-auto w-full max-w-sm rounded-lg border border-ink-12 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <h2 id="feedback-title" className="font-display text-lg font-bold text-navy">
            How did we do?
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="-m-1 rounded-md p-1 text-navy-mid hover:bg-cream hover:text-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {state === "sent" ? (
          <div className="mt-6 flex flex-col items-center gap-2 py-4 text-center">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-flag-g-bg text-flag-g-text">
              <Check className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold text-navy">Thanks for the feedback!</p>
          </div>
        ) : (
          <>
            <p className="mt-1 text-sm text-navy-mid">
              Tell us how your experience with KnowUrPolicy has been.
            </p>

            <div className="mt-4 flex justify-center">
              <StarRating value={rating} onChange={setRating} />
            </div>

            <label htmlFor="feedback-message" className="sr-only">
              Your feedback
            </label>
            <textarea
              id="feedback-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Anything you'd like us to know? (optional)"
              rows={3}
              maxLength={4000}
              className="mt-4 w-full resize-none rounded-md border border-ink-22 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-navy-mid focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30"
            />

            {state === "error" && (
              <p role="alert" className="mt-2 text-xs text-flag-r-text">
                Couldn&apos;t send your feedback. Please try again.
              </p>
            )}

            <button
              type="button"
              onClick={submit}
              disabled={rating === 0 || state === "sending"}
              className="btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {state === "sending" ? (
                <>
                  <Loader className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                "Send feedback"
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** 5-star rating input with half-star precision (click the left/right half
 *  of a star to select x.5 / x). Hovering previews the value; the actual
 *  selection persists in `value` until changed. */
function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const display = hover ?? value;

  return (
    <div
      className="flex gap-1"
      onMouseLeave={() => setHover(null)}
      role="radiogroup"
      aria-label="Star rating"
    >
      {[1, 2, 3, 4, 5].map((i) => {
        const fillPercent =
          display >= i ? 100 : display >= i - 0.5 ? 50 : 0;
        return (
          <div key={i} className="relative h-8 w-8">
            <Star className="h-8 w-8 text-ink-22" strokeWidth={1.5} />
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ width: `${fillPercent}%` }}
            >
              <Star className="h-8 w-8 fill-amber text-amber" strokeWidth={1.5} />
            </div>
            <button
              type="button"
              aria-label={`Rate ${i - 0.5} out of 5 stars`}
              className="absolute inset-y-0 left-0 w-1/2"
              onMouseEnter={() => setHover(i - 0.5)}
              onClick={() => onChange(i - 0.5)}
            />
            <button
              type="button"
              aria-label={`Rate ${i} out of 5 stars`}
              className="absolute inset-y-0 right-0 w-1/2"
              onMouseEnter={() => setHover(i)}
              onClick={() => onChange(i)}
            />
          </div>
        );
      })}
    </div>
  );
}
