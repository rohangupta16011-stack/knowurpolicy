"use client";

import { useEffect, useState } from "react";
import { Copy, ExternalLink } from "lucide-react";
import {
  androidIntentUrl,
  detectInAppBrowser,
  iosSafariUrl,
  type InAppInfo,
} from "@/lib/in-app-browser";

/** True inside Instagram / Facebook / other in-app browsers (client only). */
export function useInAppBrowser(): InAppInfo | null {
  const [info, setInfo] = useState<InAppInfo | null>(null);
  useEffect(() => {
    setInfo(detectInAppBrowser(navigator.userAgent));
  }, []);
  return info;
}

/** Hand-off panel shown instead of Google sign-in inside in-app browsers,
 *  where Google blocks OAuth. Carries the first-touch utm values over so the
 *  visit stays attributed to the ad. */
export default function OpenInBrowser({ os }: { os: InAppInfo["os"] }) {
  const [url, setUrl] = useState(() =>
    typeof window === "undefined" ? "" : `${window.location.origin}/analyze`,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const base = `${window.location.origin}/analyze`;
    fetch("/api/attribution")
      .then((r) => r.json())
      .then((a: { source: string | null; campaign: string | null }) => {
        const p = new URLSearchParams();
        if (a.source && a.source !== "direct") p.set("utm_source", a.source);
        if (a.campaign) p.set("utm_campaign", a.campaign);
        if (a.source === "meta") p.set("utm_medium", "paid");
        setUrl(p.size ? `${base}?${p}` : base);
      })
      .catch(() => setUrl(base));
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link and open it in your browser:", url);
    }
  }

  const primaryHref =
    os === "android"
      ? androidIntentUrl(url)
      : os === "ios"
        ? iosSafariUrl(url)
        : url;
  const browserName = os === "ios" ? "Safari" : "Chrome";

  return (
    <div className="space-y-3 rounded-md border border-amber/40 bg-amber-soft px-4 py-4 text-sm text-navy">
      <div className="font-semibold">
        Open this page in {browserName} to continue
      </div>
      <p className="text-xs leading-relaxed text-navy-mid">
        Google sign-in doesn&apos;t work inside the Instagram or Facebook app.
        Open KnowUrPolicy in your phone&apos;s browser and your free analysis
        will be waiting.
      </p>
      {url && (
        <a
          href={primaryHref}
          className="btn-primary flex w-full items-center justify-center gap-2"
        >
          <ExternalLink className="h-4 w-4" /> Open in {browserName}
        </a>
      )}
      <button
        type="button"
        onClick={copy}
        className="flex w-full items-center justify-center gap-2 rounded-md border border-ink-22 bg-white px-4 py-2.5 text-sm font-semibold text-navy"
      >
        <Copy className="h-4 w-4" /> {copied ? "Link copied" : "Copy link"}
      </button>
      <p className="text-center text-xs text-navy-mid">
        Or tap <strong>•••</strong> at the top of the screen and choose{" "}
        <strong>Open in external browser</strong>.
      </p>
    </div>
  );
}
