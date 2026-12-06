import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleCheck,
  EyeOff,
  Lock,
  MessageCircle,
  OctagonAlert,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import LegalDisclaimer from "@/components/LegalDisclaimer";
import Nav from "@/components/Nav";
import { FAQS, META_DESCRIPTION } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { POLICIES } from "@/lib/policies";
import { getPricingFromRequest, type PricingTier } from "@/lib/pricing";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default function LandingPage() {
  // Detected once per request on the server (read from Vercel edge header).
  const pricing = getPricingFromRequest();

  return (
    <>
      <StructuredData pricing={pricing} />
      <Nav />
      <main>
        <Hero />
        <Features />
        <SamplePreview />
        <Pricing pricing={pricing} />
        <Explained />
        <FAQ />
      </main>
      <Footer />
      <LegalDisclaimer />
    </>
  );
}

// JSON-LD per SEO audit §02 — SoftwareApplication for SaaS rich snippets,
// FAQPage for Google answer boxes. Single source of truth for the FAQ
// content (lib/content.ts) so what users see matches what Google indexes.
function StructuredData({ pricing }: { pricing: PricingTier }) {
  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: META_DESCRIPTION,
    offers: [
      {
        "@type": "Offer",
        name: "Free analysis",
        price: "0",
        priceCurrency: "USD",
        description:
          "1 document analysis + 1 Q&A question per Google account, no payment required",
      },
      {
        "@type": "Offer",
        name: "Additional analysis",
        price: String(pricing.perDoc),
        priceCurrency: pricing.currency,
        description: "Per-document analysis after the free first one",
      },
      {
        "@type": "Offer",
        name: "Full PDF report",
        price: String(pricing.downloadPerDoc),
        priceCurrency: pricing.currency,
        description: "Download the full analysis as a formatted PDF",
      },
      {
        "@type": "Offer",
        name: `${pricing.qaBundleSize} Q&A questions`,
        price: String(pricing.qaBundlePrice),
        priceCurrency: pricing.currency,
        description: `Bundle of ${pricing.qaBundleSize} additional Q&A questions about your document`,
      },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  // Organization entity for Google Knowledge Panel + LLM citation grounding.
  // Per visibility cycle 1 / technical-schema agent output 2026-05-30.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "KnowUrPolicy — AI document analyser",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "KnowUrPolicy is an AI-powered document comprehension service that analyses any PDF policy, contract, lease, or NDA in about 30 seconds and returns a plain-English clause-by-clause breakdown with risk flags. Operated from India.",
    foundingDate: "2026",
    areaServed: "Worldwide",
    knowsLanguage: ["en", "en-IN", "en-US", "en-GB"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
      {
        "@type": "ContactPoint",
        contactType: "privacy",
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
    ],
  };

  // WebSite entity — enables Google sitelinks search box. potentialAction
  // routes through the homepage as a search target until KUP ships a real
  // /search route.
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "AI document analyser — upload any policy, contract, lease, or NDA and get a plain-English breakdown in 30 seconds.",
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApp) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Subtle ambient glow — kept very tame to preserve editorial calm */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-amber-soft opacity-40 blur-3xl" />

      <div className="mx-auto max-w-3xl px-6 pb-16 pt-20 text-center sm:pt-28">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          The fine print, decoded.
        </div>

        {/* Emphasis on 'before it's too late' (the anxiety trigger),
            not 'act' (the weakest word) — per UX audit P1. */}
        <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-navy sm:text-5xl">
          Understand what you&apos;re signing
          <br />
          <em className="not-italic text-amber">before it&apos;s too late.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base text-navy-mid">
          Upload any policy, contract, lease, terms of service, or legal
          document. Get a plain-English breakdown of what&apos;s included,
          what&apos;s not, and what puts you at risk — in 30 seconds.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/analyze" className="btn-primary text-base">
            Get your free analysis
          </Link>
          <a href="#sample" className="btn-ghost">
            See a sample →
          </a>
        </div>
        <p className="mt-3 text-xs text-navy-mid">
          Sign in with Google · no card · 30 seconds
        </p>

        <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-navy-mid">
          <Trust icon={<ShieldCheck className="h-3.5 w-3.5 text-flag-g-text" />}>
            Deleted immediately after analysis
          </Trust>
          <Trust icon={<Lock className="h-3.5 w-3.5 text-flag-g-text" />}>
            GDPR compliant
          </Trust>
          <Trust icon={<EyeOff className="h-3.5 w-3.5 text-flag-g-text" />}>
            Never used for AI training
          </Trust>
        </ul>
      </div>
    </section>
  );
}

function Trust({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-1.5 font-medium">
      {icon}
      {children}
    </li>
  );
}

function Features() {
  const items = [
    {
      icon: <CircleCheck className="h-5 w-5" />,
      title: "Clause breakdown",
      desc: "Every clause explained in plain English with a green / yellow / red risk flag.",
    },
    {
      icon: <AlertTriangle className="h-5 w-5" />,
      title: "Exclusion spotlight",
      desc: "What's NOT covered — the section insurers don't put in the brochure.",
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "Ask anything",
      desc: "Get direct answers grounded in your specific document. No general knowledge.",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10 max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          How it works
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          An AI document analyser built for everyday people.
        </h2>
        <p className="mt-3 text-base text-navy-mid">
          Upload any policy, contract, lease, terms-of-service or other legal
          document as a PDF. KnowUrPolicy reads every clause, translates the
          legalese to plain English, and flags what you actually need to read.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-ink-12 bg-white p-6"
          >
            <div className="text-amber">{item.icon}</div>
            <div className="mt-3 text-sm font-semibold text-navy">
              {item.title}
            </div>
            <p className="mt-1 text-sm text-navy-mid">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SamplePreview() {
  return (
    <section id="sample" className="mx-auto max-w-4xl px-6 pb-20">
      <div className="mb-10 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          Sample analysis
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          What you get back.
        </h2>
        <p className="mt-2 text-sm text-navy-mid">
          Example below uses a home insurance policy. The same structure works
          for contracts, leases, T&amp;Cs, NDAs — anything you sign.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-ink-12 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-ink-12 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy">
            <span className="text-amber">📄</span>
            home_insurance_2026.pdf
          </div>
          <span className="rounded-full bg-flag-y-bg px-3 py-1 text-xs font-semibold text-flag-y-text">
            Moderate — 54/100
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="rounded-lg border border-ink-12 bg-cream p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-amber">
              Plain English summary
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy">
              A standard homeowners policy covering fire, theft, and weather
              damage to your property, with personal liability up to $100,000.
              Key exclusions include all flood damage and gradual wear and tear.
              You must notify the insurer within 14 days of any incident.
            </p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <ClauseCard
              accent="g"
              tag="Standard"
              title="Fire and smoke damage"
              text="Fully covered for fire, smoke, and explosion damage to the building structure and attached structures."
            />
            <ClauseCard
              accent="r"
              tag="Red flag"
              title="Flood damage excluded"
              text="All flooding — groundwater, storm surge, river overflow — is completely excluded. Separate flood policy required."
            />
            <ClauseCard
              accent="y"
              tag="Watch"
              title="14-day claim notice"
              text="You must report claims within 14 days. Late reporting may reduce or void your payout, even if covered."
            />
            <ClauseCard
              accent="r"
              tag="Red flag"
              title="Vacancy clause"
              text="Coverage suspends if the home is unoccupied for more than 60 consecutive days. Easy to overlook."
            />
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-md bg-amber-soft px-4 py-3 sm:flex-row">
            <p className="text-sm text-navy">
              <strong className="font-semibold">Your turn.</strong> Upload your
              own policy and see what comes back.
            </p>
            <Link
              href="/analyze"
              className="btn-primary !py-2 whitespace-nowrap text-sm"
            >
              Try with your document
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClauseCard({
  accent,
  tag,
  title,
  text,
}: {
  accent: "g" | "y" | "r";
  tag: string;
  title: string;
  text: string;
}) {
  const stripeColor = {
    g: "bg-flag-g-text",
    y: "bg-flag-y-border",
    r: "bg-flag-r-text",
  }[accent];

  const flagClass = { g: "flag-g", y: "flag-y", r: "flag-r" }[accent];

  // Icon reinforces colour for users with colour-vision deficiency — WCAG 1.4.1.
  const FlagIcon = { g: CircleCheck, y: AlertTriangle, r: OctagonAlert }[accent];

  return (
    <div className="group overflow-hidden rounded-lg border border-ink-12 bg-white transition hover:border-ink-22 hover:shadow-sm">
      <div className="flex items-stretch">
        <div className={`w-1 flex-none ${stripeColor}`} />
        <div className="flex-1 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <span className="text-sm font-semibold text-navy">{title}</span>
            <span className={`flag ${flagClass} text-[10px]`}>
              <FlagIcon className="h-3 w-3" />
              {tag}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-navy-mid">{text}</p>
        </div>
      </div>
    </div>
  );
}

function Pricing({ pricing }: { pricing: PricingTier }) {
  return (
    <section id="pricing" className="mx-auto max-w-3xl px-6 pb-20">
      <div className="mb-10 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          Pricing
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          One free analysis. Then pay per document.
        </h2>
        <p className="mt-3 text-sm text-navy-mid">
          No subscription. No commitment. Pay only when you upload another.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Free */}
        <div className="rounded-lg border border-ink-12 bg-white p-6">
          <div className="font-display text-xl font-bold text-navy">Free</div>
          <div className="mt-2 font-display text-3xl font-bold text-navy">
            {pricing.symbol}0
            <span className="ml-1 text-sm font-medium text-navy-mid">
              once, no card
            </span>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-navy">
            <FeatureItem>1 full document analysis</FeatureItem>
            <FeatureItem>1 free Q&amp;A follow-up question</FeatureItem>
            <FeatureItem>On-screen preview of every section</FeatureItem>
          </ul>
          <Link href="/analyze" className="btn-secondary mt-6 w-full">
            Sign in &amp; try free
          </Link>
        </div>

        {/* Per-document — featured */}
        <div className="relative rounded-lg border-2 border-amber bg-white p-6">
          <span className="absolute -top-2.5 left-6 rounded-full bg-amber px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
            Pay per document
          </span>
          <div className="font-display text-xl font-bold text-navy">
            Each additional analysis
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-navy">
            {pricing.perDocDisplay}
            <span className="ml-1 text-sm font-medium text-navy-mid">
              per document
            </span>
          </div>
          <p className="mt-1 text-xs text-navy-mid">
            Charged in {pricing.currency}
          </p>
          <ul className="mt-5 space-y-2 text-sm text-navy">
            <FeatureItem>Full analysis in ~30 seconds</FeatureItem>
            <FeatureItem>Same on-screen preview as the free tier</FeatureItem>
            <FeatureItem>No subscription · pay only what you use</FeatureItem>
          </ul>
          <Link href="/analyze" className="btn-primary mt-6 w-full">
            Get started
          </Link>
        </div>
      </div>

      {/* Optional add-ons — clearly separate from the main per-doc price */}
      <div className="mt-6 rounded-lg border border-ink-12 bg-cream/60 p-5">
        <div className="text-xs font-semibold uppercase tracking-[0.08em] text-amber">
          Optional add-ons
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="flex items-baseline justify-between rounded-md border border-ink-12 bg-white px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-navy">
                Full PDF report
              </div>
              <div className="text-xs text-navy-mid">
                Every clause, every risk — save / print / share
              </div>
            </div>
            <div className="font-display text-lg font-bold text-navy">
              {pricing.downloadPerDocDisplay}
            </div>
          </div>
          <div className="flex items-baseline justify-between rounded-md border border-ink-12 bg-white px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-navy">
                {pricing.qaBundleSize} more Q&amp;A questions
              </div>
              <div className="text-xs text-navy-mid">
                After your free question, in a single bundle
              </div>
            </div>
            <div className="font-display text-lg font-bold text-navy">
              {pricing.qaBundlePriceDisplay}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 h-4 w-4 flex-none text-flag-g-text" />
      <span>{children}</span>
    </li>
  );
}

// Links into /policies and /guides so the content pages get crawled from the
// homepage, not only from the footer.
function Explained() {
  return (
    <section id="explained" className="mx-auto max-w-5xl px-6 pb-20">
      <div className="mb-8 max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          Free guides
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          Popular policies and clauses, explained.
        </h2>
        <p className="mt-3 text-base text-navy-mid">
          Waiting periods, room rent limits and claim deadlines from the
          insurer&apos;s own policy wording, with clause numbers.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-navy">Health policies</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {POLICIES.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/policies/${p.slug}`}
                  className="text-navy-mid underline-offset-2 hover:text-amber hover:underline"
                >
                  {p.insurer} {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/policies"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber"
          >
            All policies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-navy">Clauses</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="text-navy-mid underline-offset-2 hover:text-amber hover:underline"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/guides"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber"
          >
            All guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-2xl px-6 pb-24">
      <div className="mb-8 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">
          FAQ
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          Questions, answered.
        </h2>
      </div>
      <div className="divide-y divide-ink-12 overflow-hidden rounded-lg border border-ink-12 bg-white">
        {FAQS.map((item) => (
          <details key={item.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-navy">
              {item.q}
              <span className="ml-4 inline-block text-amber transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-navy-mid">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

