"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import PaymentButton from "@/components/PaymentButton";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type StoreItem = {
  slug: string;
  name: string;
  tagline: string;
  priceInr: number;
  includes: string[];
  pages: string;
  featured?: boolean;
};

export default function StoreCard({ item }: { item: StoreItem }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const validEmail = EMAIL_RE.test(email.trim().toLowerCase());
  const href = token ? `/api/products/download?t=${encodeURIComponent(token)}` : "";

  return (
    <div
      className={`flex flex-col rounded-xl border bg-white p-6 ${
        item.featured ? "border-amber shadow-md" : "border-ink-12"
      }`}
    >
      {item.featured && (
        <span className="mb-3 self-start rounded-full bg-amber/10 px-2.5 py-0.5 text-xs font-semibold text-amber">
          Best value
        </span>
      )}
      <h2 className="font-display text-xl font-bold text-navy">{item.name}</h2>
      <p className="mt-2 text-sm text-navy-mid">{item.tagline}</p>
      <p className="mt-4 font-display text-3xl font-bold text-navy">
        ₹{item.priceInr}
        <span className="ml-2 text-xs font-medium text-navy-mid">{item.pages}</span>
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-navy">
        {item.includes.map((line) => (
          <li key={line} className="flex gap-2">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-amber" />
            {line}
          </li>
        ))}
      </ul>

      {token ? (
        <div className="mt-6 space-y-2">
          <a href={href} className="btn-primary w-full">
            <Download className="h-4 w-4" /> Download your PDF
          </a>
          <p className="text-center text-xs text-navy-mid">
            Save the PDF to your phone or computer. Lost it? Contact us with your payment ID and we'll resend it.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          <label className="block text-xs font-semibold text-navy" htmlFor={`email-${item.slug}`}>
            Your email (for the receipt)
          </label>
          <input
            id={`email-${item.slug}`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-ink-12 px-3 py-2 text-sm text-navy outline-none focus:border-amber"
          />
          <PaymentButton
            email={validEmail ? email.trim() : ""}
            product={`kit_${item.slug}`}
            label={`Buy for ₹${item.priceInr}`}
            successHidden
            onSuccess={(r) => {
              if (r.productToken) {
                setToken(r.productToken);
                window.location.assign(
                  `/api/products/download?t=${encodeURIComponent(r.productToken)}`,
                );
              }
            }}
          />
        </div>
      )}
    </div>
  );
}
