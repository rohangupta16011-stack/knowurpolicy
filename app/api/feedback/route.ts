import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SOURCES = new Set(["post_download", "nav_button"]);

type FeedbackBody = {
  rating?: number;
  message?: string;
  email?: string;
  source?: string;
  page?: string;
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as FeedbackBody | null;

  const rating = body?.rating;
  const message = body?.message?.trim() ?? "";
  const email = body?.email?.trim().toLowerCase() || null;
  const source = body?.source?.trim();
  const page = body?.page?.trim().slice(0, 300) ?? null;

  // Half-star increments only, 0.5–5.
  if (
    typeof rating !== "number" ||
    rating < 0.5 ||
    rating > 5 ||
    Math.round(rating * 2) !== rating * 2
  ) {
    return NextResponse.json(
      { error: "invalid_rating", message: "Please select a star rating." },
      { status: 400 },
    );
  }
  if (message.length > 4000) {
    return NextResponse.json(
      { error: "invalid_message", message: "Feedback is too long." },
      { status: 400 },
    );
  }
  if (email && (!EMAIL_RE.test(email) || email.length > 254)) {
    return NextResponse.json(
      { error: "invalid_email", message: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!source || !ALLOWED_SOURCES.has(source)) {
    return NextResponse.json(
      { error: "invalid_source", message: "Unrecognised feedback source." },
      { status: 400 },
    );
  }

  const submittedAt = new Date().toISOString();
  const payload = {
    topic: "feedback",
    rating,
    message,
    email,
    source,
    page,
    submitted_at: submittedAt,
    secret: process.env.GOOGLE_SHEETS_SHARED_SECRET ?? null,
  };

  // Same Apps Script webhook the contact form uses — it's schema-tolerant
  // (writes whatever keys arrive), so no separate sheet/script needed.
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        console.error(
          `[feedback] sheets webhook returned ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}`,
        );
      }
    } catch (e) {
      console.error(
        `[feedback] sheets webhook failed: ${e instanceof Error ? e.message : e}`,
      );
    }
  }

  console.log(
    `[feedback] ${rating}★ from ${email ?? "anonymous"} (${source})${page ? ` on ${page}` : ""} :: ${message.slice(0, 200)}`,
  );

  return NextResponse.json({ ok: true });
}
