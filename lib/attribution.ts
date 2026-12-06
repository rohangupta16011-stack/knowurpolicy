import type { NextRequest } from "next/server";

// First-touch attribution. middleware.ts sets ATTRIBUTION_COOKIE on a
// visitor's first page view; the first time that visitor's email reaches
// email_usage, recordFirstSource (lib/attribution-server.ts) copies it onto
// the row so the funnel can be split by channel (Reddit, Google, Instagram,
// direct...).
//
// Edge-safe: imported by middleware, so no server-only dependencies here.

export const ATTRIBUTION_COOKIE = "kup_src";

export type Attribution = {
  /** utm_source, else the referring host, else "direct". */
  source: string;
  campaign: string | null;
  /** Path of the first page viewed, e.g. /policies/hdfc-ergo-optima-secure. */
  landing: string;
};

const clip = (v: string | null | undefined, max: number) =>
  v ? v.slice(0, max) : null;

export function attributionFromLanding(req: NextRequest): Attribution {
  const { searchParams, pathname, hostname } = req.nextUrl;
  let source = searchParams.get("utm_source");
  if (!source) {
    const referer = req.headers.get("referer");
    try {
      const host = referer ? new URL(referer).hostname : "";
      source = host && host !== hostname ? host.replace(/^www\./, "") : null;
    } catch {
      source = null;
    }
  }
  return {
    source: clip(source?.toLowerCase(), 100) ?? "direct",
    campaign: clip(searchParams.get("utm_campaign"), 100),
    landing: clip(pathname, 200) ?? "/",
  };
}

export function readAttribution(req: NextRequest): Attribution | null {
  const raw = req.cookies.get(ATTRIBUTION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const a = JSON.parse(raw) as Partial<Attribution>;
    if (typeof a.source !== "string" || typeof a.landing !== "string") return null;
    return {
      source: a.source.slice(0, 100),
      campaign: typeof a.campaign === "string" ? a.campaign.slice(0, 100) : null,
      landing: a.landing.slice(0, 200),
    };
  } catch {
    return null;
  }
}
