import { ImageResponse } from "next/og";

// Shared 1200x630 social card for content pages (guides, policy explainers).
// Same brand frame as app/opengraph-image.tsx, with the page's own headline.

export const OG_SIZE = { width: 1200, height: 630 };

export function renderOgCard({ eyebrow, title }: { eyebrow: string; title: string }) {
  const fontSize = title.length > 70 ? 52 : title.length > 45 ? 60 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#FAF8F5",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 36 44" width="48" height="58" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 0 H24 L36 12 V44 H2 Z" fill="#0A2540" />
            <path d="M24 0 L36 12 H24 Z" fill="#15406B" />
            <rect x="8" y="18" width="20" height="2" rx="1" fill="#FAF8F5" opacity="0.85" />
            <rect x="8" y="24" width="20" height="2" rx="1" fill="#FAF8F5" opacity="0.85" />
            <rect x="8" y="30" width="14" height="2" rx="1" fill="#C96A00" />
          </svg>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#0A2540", letterSpacing: -1, display: "flex" }}>
            Know<span style={{ color: "#C96A00" }}>Ur</span>Policy
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 600,
              color: "#C96A00",
              fontFamily: "Helvetica, sans-serif",
              textTransform: "uppercase",
              letterSpacing: 2,
              display: "flex",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize, fontWeight: 700, color: "#0A2540", lineHeight: 1.1, letterSpacing: -1.5, display: "flex" }}>
            {title}
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#15406B", fontFamily: "Helvetica, sans-serif", display: "flex" }}>
          Plain-English policy analysis · knowurpolicy.info
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
