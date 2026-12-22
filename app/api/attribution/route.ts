import { NextResponse, type NextRequest } from "next/server";
import { readAttribution } from "@/lib/attribution";

// Returns this visitor's first-touch utm values (no personal data) so the
// "open in your browser" hand-off can carry them over: the real browser has
// its own cookie jar and would otherwise record the visit as "direct".
export function GET(req: NextRequest) {
  const a = readAttribution(req);
  return NextResponse.json(
    { source: a?.source ?? null, campaign: a?.campaign ?? null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
