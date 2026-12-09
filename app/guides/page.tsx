import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Health Insurance Clauses Explained in Plain English",
  description:
    "Plain-English guides to the health insurance clauses that decide if a claim is paid: claim intimation deadlines, pre-existing disease waits and more.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <LegalPageLayout
      title="Insurance clauses, explained"
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
      ]}
    >
      <p>
        The clauses that decide whether a claim gets paid are rarely in the
        exclusions list. Each guide takes one of them and explains what it
        says, where to find it in your policy, and what to do about it.
      </p>
      <ul className="space-y-6">
        {GUIDES.map((g) => (
          <li key={g.slug} className="border-b border-ink-12 pb-6">
            <Link
              href={`/guides/${g.slug}`}
              className="font-display text-xl font-bold text-navy hover:text-amber"
            >
              {g.title}
            </Link>
            <p className="mt-2 text-sm text-navy-mid">{g.description}</p>
          </li>
        ))}
      </ul>
      <p>
        Want these clauses checked in your own policy?{" "}
        <Link href="/" className="font-semibold text-navy underline hover:text-amber">
          Upload your policy document
        </Link>{" "}
        for a clause-by-clause breakdown with risk flags. The first document is
        free. You can also{" "}
        <Link href="/policies" className="font-semibold text-navy underline hover:text-amber">
          compare popular health plans
        </Link>
        .
      </p>
    </LegalPageLayout>
  );
}
