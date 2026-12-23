import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistOffer from "@/components/ChecklistOffer";
import LegalPageLayout from "@/components/LegalPageLayout";
import { formatGuideDate } from "@/lib/guides";
import { POLICIES, getPolicy, type Policy } from "@/lib/policies";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const policy = getPolicy(params.slug);
  if (!policy) return {};
  const path = `/policies/${policy.slug}`;
  return {
    title: policy.metaTitle,
    description: policy.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: policy.title,
      description: policy.description,
      modifiedTime: policy.updated,
    },
    twitter: {
      card: "summary_large_image",
      title: policy.title,
      description: policy.description,
    },
  };
}

export default function PolicyPage({ params }: { params: { slug: string } }) {
  const policy = getPolicy(params.slug);
  if (!policy) notFound();
  const related = POLICIES.filter((p) => p.slug !== policy.slug);

  return (
    <LegalPageLayout
      title={policy.title}
      lastUpdated={formatGuideDate(policy.updated)}
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Policies", path: "/policies" },
        {
          name: `${policy.insurer} ${policy.name}`,
          path: `/policies/${policy.slug}`,
        },
      ]}
    >
      <StructuredData policy={policy} />

      <aside className="rounded-md border border-ink-12 bg-white px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber">
          Short answer
        </p>
        <p className="mt-2">{policy.shortAnswer}</p>
        <Link href="/analyze" className="btn-primary mt-4 inline-flex text-sm">
          Check what your own copy covers, free →
        </Link>
      </aside>

      <H2>Key terms at a glance</H2>
      <p className="text-sm text-navy-mid">
        From the {policy.insurer} {policy.name} policy wording, UIN {policy.uin}
        . Clause numbers are in brackets.
      </p>
      <dl className="divide-y divide-ink-12 rounded-md border border-ink-12 bg-white">
        {policy.facts.map((f) => (
          <div
            key={f.label}
            className="grid gap-1 px-5 py-3 sm:grid-cols-[12rem_1fr]"
          >
            <dt className="font-semibold">{f.label}</dt>
            <dd>
              {f.value}{" "}
              <span className="whitespace-nowrap text-xs text-navy-mid">
                ({f.ref})
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <H2>Clauses people miss</H2>
      <Ul>
        {policy.watchOuts.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </Ul>

      <CheckYourCopy policy={policy} />
      <ChecklistOffer />

      <H2>Frequently asked questions</H2>
      <div className="space-y-5">
        {policy.faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-1">{f.a}</p>
          </div>
        ))}
      </div>

      <H2>Source</H2>
      <Ul>
        <li>
          <a
            href={policy.wording.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber underline-offset-2 hover:underline"
          >
            {policy.wording.label}
          </a>
        </li>
      </Ul>

      <p className="text-sm text-navy-mid">
        KnowUrPolicy is independent and not affiliated with {policy.insurer}.
        This page summarises the published policy wording in plain English. It
        isn&apos;t legal or insurance advice, and your own policy schedule, plan
        and add-ons decide what applies to you.
      </p>

      {related.length > 0 && (
        <>
          <H2>Other policies explained</H2>
          <Ul>
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/policies/${p.slug}`}
                  className="text-amber underline-offset-2 hover:underline"
                >
                  {p.insurer} {p.name}
                </Link>
              </li>
            ))}
          </Ul>
        </>
      )}
    </LegalPageLayout>
  );
}

// Plans, add-ons and versions change the numbers above, so the CTA is about
// checking the reader's own copy, not the product in general.
function CheckYourCopy({ policy }: { policy: Policy }) {
  return (
    <aside className="rounded-md border border-ink-12 bg-white px-5 py-5">
      <p className="font-display text-xl font-bold text-navy">
        Your {policy.name} may differ from this page
      </p>
      <p className="mt-2 text-sm">
        Your plan, the add-ons you chose and your policy version change these
        numbers. Upload your own policy PDF and KnowUrPolicy pulls out your
        exact waiting periods, room limits and claim deadlines in about 30
        seconds. Your first analysis is free.
      </p>
      <Link href="/analyze" className="btn-primary mt-4">
        Check my policy free
      </Link>
    </aside>
  );
}

// Article + FAQPage JSON-LD. BreadcrumbList comes from LegalPageLayout.
function StructuredData({ policy }: { policy: Policy }) {
  const url = `${SITE_URL}/policies/${policy.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: policy.title,
    description: policy.description,
    url,
    mainEntityOfPage: url,
    dateModified: policy.updated,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
    },
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: policy.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 font-display text-2xl font-bold text-navy">
      {children}
    </h2>
  );
}

function Ul({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-amber">{children}</ul>
  );
}
