import type { NextRequest } from "next/server";
import { readAttribution } from "@/lib/attribution";
import { supabaseAdmin } from "@/lib/supabase-admin";

/**
 * Stamps the visitor's first-touch source onto their email_usage row, once.
 * Never throws: attribution must not break an analysis.
 */
export async function recordFirstSource(req: NextRequest, email: string) {
  const a = readAttribution(req);
  if (!a) return;
  try {
    const { error } = await supabaseAdmin()
      .from("email_usage")
      .update({
        first_source: a.source,
        first_campaign: a.campaign,
        first_landing: a.landing,
      })
      .eq("email", email)
      .is("first_source", null);
    if (error) console.error(`[attribution] update failed: ${error.message}`);
  } catch (e) {
    console.error(`[attribution] update failed: ${e instanceof Error ? e.message : e}`);
  }
}
