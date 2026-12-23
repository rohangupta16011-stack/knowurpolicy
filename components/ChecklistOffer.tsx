"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ListChecks } from "lucide-react";
import { CHECKLIST } from "@/lib/checklist";
import { trackPixel } from "@/lib/meta-pixel";

type State = "idle" | "loading" | "done" | "error";

/** Email-only offer for visitors without their policy PDF to hand: enter an
 *  email, see the 7-clause renewal checklist straight away. */
export default function ChecklistOffer({
  heading = "No policy PDF handy?",
}: {
  heading?: string;
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setError(null);
    try {
      const res = await fetch("/api/checklist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message ?? "Something went wrong. Try again.");
        setState("error");
        return;
      }
      trackPixel("Lead", { content_name: "checklist" });
      setState("done");
    } catch {
      setError("Network error. Try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <section className="rounded-md border border-ink-12 bg-white px-5 py-5 text-sm text-navy">
        <p className="flex items-center gap-2 font-display text-lg font-bold">
          <ListChecks className="h-5 w-5 text-amber" /> 7 clauses to check
          before you renew
        </p>
        <p className="mt-1 text-xs text-navy-mid">
          Open your policy wording and find each of these. Screenshot this list
          to keep it.
        </p>
        <ol className="mt-4 space-y-3">
          {CHECKLIST.map((item, i) => (
            <li key={item.title} className="flex gap-3">
              <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-amber text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <div>
                <div className="font-semibold">{item.title}</div>
                <p className="mt-0.5 text-navy-mid">{item.check}</p>
                <Link
                  href={item.href}
                  className="mt-0.5 inline-block text-xs font-semibold text-amber underline-offset-2 hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-navy-mid">
          When you have the PDF, upload it and KnowUrPolicy finds all of these
          for you in about 30 seconds. Your first analysis is free.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-md border border-ink-12 bg-white px-5 py-5 text-sm text-navy">
      <p className="font-display text-lg font-bold">{heading}</p>
      <p className="mt-1 text-navy-mid">
        Get our free checklist of the 7 clauses that decide whether a health
        claim gets paid. Takes 2 minutes to check against your policy.
      </p>
      <form onSubmit={submit} className="mt-3 space-y-2">
        <label htmlFor="checklist-email" className="sr-only">
          Email address
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="checklist-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={state === "loading"}
            className="flex-1 rounded-md border border-ink-22 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-navy-mid focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="btn-primary whitespace-nowrap"
          >
            {state === "loading" ? "…" : "Show me the checklist"}
          </button>
        </div>
        {error && <p className="text-xs text-flag-r-text">{error}</p>}
        <p className="text-xs text-navy-mid">
          We may email you new clause guides. Unsubscribe any time. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </form>
    </section>
  );
}
