"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const DEFAULT_PIXEL_ID = "2506553026819377";
const PROD_HOST = "knowurpolicy.info";

// Meta (Facebook) Pixel loader. Only runs on the production domain, so
// dev/preview traffic stays out of the ads data. The pixel ID is public (it
// ships in every page), so it lives here; NEXT_PUBLIC_META_PIXEL_ID overrides
// it. Dataset "KnowUrPolicy website" in the knowurpolicy business portfolio.
// Fires PageView
// on first load and on every client-side route change. Conversion events
// (Lead, Purchase) are sent from lib/meta-pixel.ts.

export default function MetaPixel() {
  const pathname = usePathname();
  const firstLoad = useRef(true);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const host = window.location.hostname;
    if (host === PROD_HOST || host === `www.${PROD_HOST}`) {
      setId(process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_PIXEL_ID);
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    // The init snippet already sends the first PageView.
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [id, pathname]);

  if (!id) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${id}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}
