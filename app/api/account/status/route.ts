import { NextResponse } from "next/server";
import { normalizeEmail } from "@/lib/email-normalize";
import { supabaseServer } from "@/lib/supabase-server";
import { isSupabaseConfigured, supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

/**
 * Read-only account status for the signed-in user (via session cookie).
 * Used by Nav to decide whether "Try free" still applies — once free_used
 * is true, the user's next analysis costs money regardless of remaining
 * paid_credits, so the nav CTA shouldn't say "free" anymore.
 */
export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ signedIn: false, freeEligible: true });
  }

  const {
    data: { user },
  } = await supabaseServer().auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ signedIn: false, freeEligible: true });
  }

  const { data, error } = await supabaseAdmin()
    .from("email_usage")
    .select("free_used")
    .eq("email", normalizeEmail(user.email))
    .maybeSingle();

  if (error) {
    console.error(`[account/status] lookup failed: ${error.message}`);
    // Fail open on the copy (default "Try free") rather than block rendering.
    return NextResponse.json({ signedIn: true, freeEligible: true });
  }

  return NextResponse.json({
    signedIn: true,
    freeEligible: !data?.free_used,
  });
}
