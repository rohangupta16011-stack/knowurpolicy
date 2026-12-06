import { NextResponse, type NextRequest } from "next/server";
import { ATTRIBUTION_COOKIE, attributionFromLanding } from "@/lib/attribution";

// Records where a visitor first came from, once, in a first-party cookie.
// See lib/attribution.ts for how it reaches email_usage.
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  if (!req.cookies.has(ATTRIBUTION_COOKIE)) {
    res.cookies.set(ATTRIBUTION_COOKIE, JSON.stringify(attributionFromLanding(req)), {
      maxAge: 60 * 60 * 24 * 90,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }
  return res;
}

// Pages only: skip API routes, Next internals and files with an extension.
export const config = {
  matcher: ["/((?!api|_next|auth|.*\\.[a-z0-9]+$).*)"],
};
