import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";
import { POLICIES } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Health Insurance Policies Explained: Waiting Periods & Room Rent",
  description:
    "Plain-English breakdowns of popular Indian health insurance policies: pre-existing disease waiting periods, room rent limits, proportionate deduction and claim deadlines, with clause numbers.",
  alternates: { canonical: "/policies" },
};

export default function PoliciesIndexPage() {
  return (
    <LegalPageLayout
      title="Health policies, explained"
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Policies", path: "/policies" },
      ]}
    >
      <p>
        Each page reads one insurer&apos;s published policy wording and pulls
        out the terms that decide a claim: waiting periods, room rent,
        co-payment and deadlines, with the clause number for every figure.
      </p>
      <ul className="space-y-6">
        {POLICIES.map((p) => (
          <li key={p.slug} className="border-b border-ink-12 pb-6">
            <Link
              href={`/policies/${p.slug}`}
              className="font-display text-xl font-bold text-navy hover:text-amber"
            >
              {p.insurer} {p.name}
            </Link>
            <p className="mt-2 text-sm text-navy-mid">{p.description}</p>
          </li>
        ))}
      </ul>
    </LegalPageLayout>
  );
}
