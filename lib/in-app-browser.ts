// In-app browsers (Instagram, Facebook, Messenger, LinkedIn...) are embedded
// webviews. Google refuses OAuth inside them ("Error 403:
// disallowed_useragent"), so visitors arriving from Meta ads can't sign in
// until they reopen the page in Chrome or Safari. These helpers detect that
// case and build links that hand the page off to the real browser.

const IN_APP_UA =
  /FBAN|FBAV|FB_IAB|FBIOS|FB4A|Instagram|Messenger|LinkedInApp|Snapchat|Line\/|MicroMessenger|; wv\)/i;

export type InAppInfo = { inApp: boolean; os: "android" | "ios" | "other" };

export function detectInAppBrowser(ua: string): InAppInfo {
  const os = /android/i.test(ua)
    ? "android"
    : /iphone|ipad|ipod/i.test(ua)
      ? "ios"
      : "other";
  return { inApp: IN_APP_UA.test(ua), os };
}

/** Android: opens the URL in Chrome, falling back to the default browser. */
export function androidIntentUrl(url: string): string {
  const u = new URL(url);
  const rest = `${u.host}${u.pathname}${u.search}`;
  return `intent://${rest}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end`;
}

/** iOS 17+: asks the system to open the URL in Safari. Older iOS ignores it,
 *  so the UI also offers "copy link" and manual instructions. */
export function iosSafariUrl(url: string): string {
  return url.replace(/^https:\/\//, "x-safari-https://");
}
