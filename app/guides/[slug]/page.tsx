import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistOffer from "@/components/ChecklistOffer";
import LegalPageLayout from "@/components/LegalPageLayout";
import { GUIDES, formatGuideDate, getGuide, type Guide } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: guide.title,
      description: guide.description,
      modifiedTime: guide.updated,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();
  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <LegalPageLayout
      title={guide.title}
      lastUpdated={formatGuideDate(guide.updated)}
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
        { name: guide.title, path: `/guides/${guide.slug}` },
      ]}
    >
      <StructuredData guide={guide} />

      <aside className="rounded-md border border-ink-12 bg-white px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber">
          Short answer
        </p>
        <p className="mt-2">{guide.shortAnswer}</p>
        <Link href="/analyze" className="btn-primary mt-4 inline-flex text-sm">
          See what your own policy says about this, free →
        </Link>
      </aside>

      <H2>What the clause usually looks like</H2>
      <blockquote className="border-l-4 border-amber bg-amber-soft px-4 py-3 text-sm italic leading-relaxed">
        {guide.sampleClause}
      </blockquote>
      <p className="text-xs text-navy-mid">
        Representative wording, paraphrased. Your insurer&apos;s exact text will
        differ.
      </p>

      {guide.sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <H2>{section.heading}</H2>
          {section.paragraphs?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {section.bullets && (
            <Ul>
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </Ul>
          )}
        </section>
      ))}

      <CheckYourPolicy />
      <ChecklistOffer />

      <H2>Checklist</H2>
      <Ul>
        {guide.checklist.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </Ul>

      <H2>Frequently asked questions</H2>
      <div className="space-y-5">
        {guide.faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-1">{f.a}</p>
          </div>
        ))}
      </div>

      <H2>Sources</H2>
      <Ul>
        {guide.sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber underline-offset-2 hover:underline"
            >
              {s.label}
            </a>
          </li>
        ))}
      </Ul>

      <p className="text-sm text-navy-mid">
        This guide explains common policy wording in plain English. It
        isn&apos;t legal or insurance advice. Always confirm the terms of your
        own policy with your insurer.
      </p>

      {related.length > 0 && (
        <>
          <H2>More guides</H2>
          <Ul>
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="text-amber underline-offset-2 hover:underline"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </Ul>
        </>
      )}
    </LegalPageLayout>
  );
}

function CheckYourPolicy() {
  return (
    <aside className="rounded-md border border-ink-12 bg-white px-5 py-5">
      <p className="font-display text-xl font-bold text-navy">
        Not sure what your policy says?
      </p>
      <p className="mt-2 text-sm">
        Upload your policy PDF and KnowUrPolicy pulls out this clause and every
        other deadline, condition and waiting period, in plain English, in about
        30 seconds. Your first analysis is free.
      </p>
      <Link href="/analyze" className="btn-primary mt-4">
        Check my policy free
      </Link>
    </aside>
  );
}

// Article + FAQPage JSON-LD. BreadcrumbList comes from LegalPageLayout.
function StructuredData({ guide }: { guide: Guide }) {
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    dateModified: guide.updated,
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
    mainEntity: guide.faqs.map((item) => ({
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
