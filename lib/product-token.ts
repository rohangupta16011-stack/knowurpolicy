import crypto from "node:crypto";

// Signed download link for a purchased digital product. Stateless: HMAC over
// `${slug}|${email}|${expiresAt}` with RAZORPAY_KEY_SECRET, base64url-encoded
// so it fits in a URL. Valid 30 days so the buyer can re-download from the
// link on the thank-you screen.

const TTL_MS = 30 * 24 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.RAZORPAY_KEY_SECRET;
  if (!s) throw new Error("RAZORPAY_KEY_SECRET not set");
  return s;
}

const sign = (payload: string) =>
  crypto.createHmac("sha256", secret()).update(`product:${payload}`).digest("base64url");

export function issueProductToken(slug: string, email: string): string {
  const payload = `${slug}|${email}|${Date.now() + TTL_MS}`;
  return `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`;
}

export type ProductTokenResult =
  | { valid: true; slug: string; email: string }
  | { valid: false; reason: "malformed" | "expired" | "bad_signature" };

export function verifyProductToken(token: string): ProductTokenResult {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return { valid: false, reason: "malformed" };
  let payload: string;
  try {
    payload = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return { valid: false, reason: "malformed" };
  }
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: "bad_signature" };
  }
  const [slug, email, exp] = payload.split("|");
  if (!slug || !email || !exp) return { valid: false, reason: "malformed" };
  if (Date.now() > Number(exp)) return { valid: false, reason: "expired" };
  return { valid: true, slug, email };
}
