import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";
import StoreCard from "@/components/StoreCard";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Health Insurance Claim Kit, Comparison Workbook & Renewal Checklist",
  description:
    "Downloadable PDF toolkits for Indian health insurance: claim steps and email templates, a 15-clause policy comparison workbook, and a renewal and portability checklist. From ₹49.",
  alternates: { canonical: "/store" },
};

export default function StorePage() {
  const items = PRODUCTS.map((p) => ({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    priceInr: p.priceInr,
    includes: p.includes,
    pages: p.pages,
    featured: p.slug === "bundle",
  }));
  const ordered = [
    ...items.filter((i) => i.featured),
    ...items.filter((i) => !i.featured),
  ];

  return (
    <LegalPageLayout
      title="Health insurance toolkits"
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Store", path: "/store" },
      ]}
    >
      <p>
        Printable PDF toolkits built from IRDAI rules and the clauses we explain
        in our{" "}
        <Link href="/guides" className="font-semibold text-navy underline hover:text-amber">
          free guides
        </Link>
        . Pay once, download instantly, keep it with your policy papers.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {ordered.map((item) => (
          <StoreCard key={item.slug} item={item} />
        ))}
      </div>
      <p className="text-sm text-navy-mid">
        Secure payment by Razorpay (UPI, cards, netbanking). Prices in INR,
        inclusive of applicable taxes. If a download fails, see our{" "}
        <Link href="/refunds" className="underline hover:text-amber">refund policy</Link>{" "}
        or <Link href="/contact" className="underline hover:text-amber">contact us</Link>{" "}
        with your payment ID. These toolkits explain rules and policy wording; they
        are not legal, insurance or financial advice.
      </p>
      <p>
        Want your own policy checked instead?{" "}
        <Link href="/analyze" className="font-semibold text-navy underline hover:text-amber">
          Analyse it free
        </Link>{" "}
        for a clause-by-clause breakdown in about 30 seconds.
      </p>
    </LegalPageLayout>
  );
}
