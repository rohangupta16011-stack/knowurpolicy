import { NextRequest, NextResponse } from "next/server";
import { readAttribution } from "@/lib/attribution";
import { isDisposableEmail, normalizeEmail } from "@/lib/email-normalize";
import { isSupabaseConfigured, supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email-only lead capture for the renewal checklist. Stores the email in
// `waitlist` (source = 'checklist') with first-touch attribution so leads
// can be split by ad. Repeat sign-ups are fine: the first row wins.
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as {
    email?: string;
  } | null;
  const raw = body?.email?.trim() ?? "";
  const email = raw ? normalizeEmail(raw) : "";

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, message: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (isDisposableEmail(email)) {
    return NextResponse.json(
      { ok: false, message: "Please use your regular email address." },
      { status: 400 },
    );
  }

  if (isSupabaseConfigured()) {
    const a = readAttribution(req);
    const { error } = await supabaseAdmin()
      .from("waitlist")
      .upsert(
        {
          email,
          source: "checklist",
          first_source: a?.source ?? null,
          first_campaign: a?.campaign ?? null,
          first_landing: a?.landing ?? null,
        },
        { onConflict: "email", ignoreDuplicates: true },
      );
    if (error) {
      console.error(`[checklist] insert failed: ${error.message}`);
      return NextResponse.json(
        { ok: false, message: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  } else {
    console.log(`[checklist] ${email} (Supabase not configured)`);
  }

  return NextResponse.json({ ok: true });
}
