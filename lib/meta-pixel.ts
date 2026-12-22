// Client-side Meta Pixel events. No-ops when the pixel isn't loaded
// (env var unset, ad blocker, server render). Never pass emails, policy
// content or other personal data here.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackPixel(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params);
}
