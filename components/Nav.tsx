"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquareText } from "lucide-react";
import FeedbackModal from "@/components/FeedbackModal";
import { Logo } from "@/components/Logo";
import { isSupabaseBrowserConfigured } from "@/lib/supabase";

export default function Nav({ showTryFree = true }: { showTryFree?: boolean }) {
  // Signed-in users who've already used their free analysis shouldn't see a
  // "Try free" CTA — their next analysis costs money, so the label would be
  // misleading. Defaults to the free copy until the check resolves.
  const [freeEligible, setFreeEligible] = useState(true);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => {
    if (!showTryFree || !isSupabaseBrowserConfigured()) return;
    let cancelled = false;
    fetch("/api/account/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { freeEligible?: boolean } | null) => {
        if (!cancelled && data && typeof data.freeEligible === "boolean") {
          setFreeEligible(data.freeEligible);
        }
      })
      .catch(() => {
        // Fail open — keep the default "Try free" copy.
      });
    return () => {
      cancelled = true;
    };
  }, [showTryFree]);

  return (
    <>
      <nav className="sticky top-0 z-30 border-b border-ink-12 bg-cream/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" aria-label="KnowUrPolicy home">
            <Logo size={20} />
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium text-navy-mid sm:flex">
            <Link href="/#features" className="hover:text-navy">How it works</Link>
            <Link href="/#pricing" className="hover:text-navy">Pricing</Link>
            <Link href="/#faq" className="hover:text-navy">FAQ</Link>
            <Link href="/store" className="hover:text-navy">Toolkits</Link>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              aria-label="Feedback"
              className="flex items-center gap-1.5 rounded-full border border-ink-12 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:bg-cream sm:px-3.5"
            >
              <MessageSquareText aria-hidden="true" className="h-3.5 w-3.5 text-amber" />
              <span className="hidden sm:inline">Feedback</span>
            </button>
            {showTryFree && (
              <Link href="/analyze" className="btn-primary !py-1.5 !text-xs">
                {freeEligible ? "Try free" : "Analyse a document"}
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Rendered as a sibling, not a nav child — backdrop-filter (from
          Tailwind's backdrop-blur, above) creates a new containing block for
          position:fixed descendants, which trapped this modal inside the
          nav's own ~60px height instead of the full viewport. */}
      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        source="nav_button"
      />
    </>
  );
}
