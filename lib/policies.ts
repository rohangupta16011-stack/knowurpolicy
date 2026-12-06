// Plain-English breakdowns of specific, named health policies. Each page targets
// "<policy name> waiting period / room rent / exclusions" searches made by people
// who are buying, renewing or claiming on that exact product.
//
// Every fact here comes from the insurer's published policy wording for the UIN
// listed, with the clause number in `ref`. When an insurer files a new version,
// re-check the wording and bump `updated` and `uin` rather than editing figures
// from memory or aggregator sites.

export type PolicyFact = {
  label: string;
  value: string;
  /** Clause or section number in the wording, e.g. "5.1.1 (Excl01)". */
  ref: string;
};

export type Policy = {
  slug: string;
  insurer: string;
  name: string;
  uin: string;
  /** H1 and Article headline. */
  title: string;
  /** <title> tag; the layout template appends " — KnowUrPolicy". */
  metaTitle: string;
  description: string;
  /** The search this page is written to answer. Not rendered. */
  targetQuery: string;
  /** ISO date the wording was last checked. */
  updated: string;
  shortAnswer: string;
  facts: PolicyFact[];
  /** Clauses people miss, in plain English. */
  watchOuts: string[];
  faqs: { q: string; a: string }[];
  wording: { label: string; url: string };
};

export const POLICIES: Policy[] = [
  {
    slug: "niva-bupa-reassure-2",
    insurer: "Niva Bupa",
    name: "ReAssure 2.0",
    uin: "NBHHLIP27054V032627",
    title: "Niva Bupa ReAssure 2.0: waiting periods, room rent and the clauses to check",
    metaTitle: "Niva Bupa ReAssure 2.0 Waiting Period, Room Rent & Exclusions",
    description:
      "What Niva Bupa ReAssure 2.0's policy wording says about the pre-existing disease waiting period, the 24-month list, room category and proportionate deduction, in plain English with clause numbers.",
    targetQuery: "niva bupa reassure 2.0 waiting period",
    updated: "2026-12-02",
    shortAnswer:
      "Under the ReAssure 2.0 wording, pre-existing diseases are covered after 36 months of continuous cover, and 11 groups of listed conditions (hernia, cataract, joint replacement and others) after 24 months. New illnesses are covered after 30 days, accidents from day 1, and cancer after the 30-day wait. The PED waiting time can be changed when you buy, so the figure on your policy schedule is the one that counts.",
    facts: [
      {
        label: "Initial waiting period",
        value: "30 days for illness. Accidents are covered from day 1. Waived if you have had continuous cover for more than 12 months.",
        ref: "5.1.3 (Excl03)",
      },
      {
        label: "Pre-existing diseases",
        value: "36 months of continuous coverage, unless you chose to change the PED waiting time when buying.",
        ref: "5.1.1 (Excl01), 4.20",
      },
      {
        label: "Specified diseases and procedures",
        value: "24 months for 11 listed groups. Accidents are covered from day 1 and cancer after 30 days.",
        ref: "5.1.2 (Excl02)",
      },
      {
        label: "Room category",
        value: "Single private room or shared room, whichever you chose. ICU is always paid up to the base sum insured.",
        ref: "4.21",
      },
      {
        label: "Higher room than eligible",
        value: "Proportionate deduction: (eligible room rent ÷ actual room rent) × associated expenses, which include room, nursing, doctors' fees and OT charges.",
        ref: "Claims procedure, Annexure",
      },
      {
        label: "Co-payment and deductible",
        value: "Optional. Both are choices you can make at purchase to lower the premium, and they apply only if they are shown on your schedule.",
        ref: "4.18, 4.19",
      },
      {
        label: "Moratorium",
        value: "After 60 continuous months of cover, the policy can't be contested for non-disclosure except for established fraud.",
        ref: "Moratorium Period",
      },
    ],
    watchOuts: [
      "Increasing your sum insured restarts the PED and 24-month waits for the extra amount only. The original amount keeps its credit.",
      "If a listed condition is also a pre-existing disease, the longer of the two waits (36 months) applies.",
      "The 24-month list includes conditions people often assume are routine: kidney and gall stones, PCOD, fibroids, piles, hernia, cataract, joint replacement, tonsils and sinus surgery, and any benign cyst or lump.",
      "Choosing a shared room lowers the premium, but staying in a private room then cuts most of the bill in proportion, not just the room charge.",
      "PED cover after 36 months still depends on the condition having been declared on your proposal form and accepted.",
    ],
    faqs: [
      {
        q: "What is the pre-existing disease waiting period in Niva Bupa ReAssure 2.0?",
        a: "36 months of continuous coverage under clause 5.1.1, unless you changed the PED waiting time when you bought the policy. Check the PED waiting period printed on your policy schedule.",
      },
      {
        q: "Is hernia or cataract covered in the first two years?",
        a: "No. Both are on the 24-month specified-disease list in clause 5.1.2, unless the treatment is needed because of an accident.",
      },
      {
        q: "Does ReAssure 2.0 have a room rent limit?",
        a: "It has a room category, not a rupee cap: single private or shared, whichever you chose. If you take a higher room, associated expenses are paid in proportion to the eligible room rent.",
      },
      {
        q: "Do I keep my waiting-period credit if I port to ReAssure 2.0?",
        a: "Yes, to the extent of your prior continuous cover under IRDAI portability norms, for the sum insured you had before.",
      },
    ],
    wording: {
      label: "Niva Bupa ReAssure 2.0 policy wording (UIN NBHHLIP27054V032627)",
      url: "https://transactions.nivabupa.com/pages/doc/policy_wording/ReAssure-2.0-Policy-Wording.pdf",
    },
  },
  {
    slug: "hdfc-ergo-optima-secure",
    insurer: "HDFC ERGO",
    name: "my:Optima Secure",
    uin: "HDFHLIP25041V062425",
    title: "HDFC ERGO Optima Secure: waiting periods, room rent and the clauses to check",
    metaTitle: "HDFC ERGO Optima Secure Waiting Period, Room Rent & Claim Rules",
    description:
      "What HDFC ERGO my:Optima Secure's policy wording says about the PED waiting period, room rent by plan, proportionate deduction and claim deadlines, in plain English with clause numbers.",
    targetQuery: "hdfc ergo optima secure waiting period",
    updated: "2026-12-02",
    shortAnswer:
      "Under the my:Optima Secure wording, pre-existing diseases are covered after 36 months unless your schedule says otherwise, and listed conditions after 24 months. Room rent is at actuals on the standard plan, but Optima Lite caps it at 1% of the sum insured per day and Optima Select at a single private room. You must notify HDFC ERGO within 24 hours of an emergency admission and at least 48 hours before a planned one.",
    facts: [
      {
        label: "Initial waiting period",
        value: "30 days from the first policy start date for illness. Accidents are covered from day 1. Waived if you have had continuous cover for more than 12 months.",
        ref: "C.1.c (Excl03)",
      },
      {
        label: "Pre-existing diseases",
        value: "36 months of continuous coverage, unless your schedule says otherwise. It can be cut to 24 or 12 months, but only when the policy is first bought, and that choice can't be undone.",
        ref: "C.1.a (Excl01), 2.12",
      },
      {
        label: "Specified diseases and procedures",
        value: "24 months of continuous coverage, except for accidents.",
        ref: "C.1.b (Excl02)",
      },
      {
        label: "Room rent",
        value: "At actuals on the standard plan. Optima Lite: up to 1% of base sum insured per day (ICU 2%). Optima Select: up to a single private room by default.",
        ref: "B.1.1, 2.13",
      },
      {
        label: "Higher room than eligible",
        value: "Proportionate deduction on room rent and associated expenses. It doesn't apply where the hospital charges the same regardless of room. ICU overages cut only the ICU room charge.",
        ref: "B.1.1 note iii",
      },
      {
        label: "Claim notification",
        value: "Within 24 hours of emergency admission or before discharge, whichever is earlier. At least 48 hours before a planned admission.",
        ref: "Claims procedure 1.1",
      },
      {
        label: "Reimbursement documents",
        value: "Within 30 days of discharge. Post-hospitalisation bills within 15 days of finishing that treatment.",
        ref: "Claims procedure, time limits",
      },
      {
        label: "Moratorium",
        value: "After 60 continuous months of cover, the policy can't be contested for non-disclosure except for established fraud.",
        ref: "1.6",
      },
    ],
    watchOuts: [
      "The plan name matters more than the product name. Optima Lite's 1% room cap means a ₹10 lakh policy pays up to ₹10,000 a day for the room, and a pricier room shrinks most of the bill in proportion.",
      "The option to shorten the PED wait to 1 or 2 years is offered only at the first purchase and only through the sales channel. You can't add it at renewal.",
      "Hospitalisation must last at least 24 consecutive hours, except for listed day-care procedures.",
      "Premiums depend on your city tier (Tier 1 is Delhi NCR, Mumbai region, Thane, Navi Mumbai, Surat, Ahmedabad and Vadodara), but the wording says no co-payment applies when a Tier 2 customer is treated in a Tier 1 city.",
      "Increasing the sum insured restarts the PED and 24-month waits for the extra amount.",
    ],
    faqs: [
      {
        q: "What is the pre-existing disease waiting period in HDFC ERGO Optima Secure?",
        a: "36 months of continuous coverage, unless your policy schedule states a shorter period because the 12- or 24-month option was chosen at purchase.",
      },
      {
        q: "Does Optima Secure have a room rent limit?",
        a: "Not on the standard plan, where room rent is at actuals. The Optima Lite plan caps it at 1% of base sum insured per day, and Optima Select at a single private room by default.",
      },
      {
        q: "How soon must I inform HDFC ERGO about a hospitalisation?",
        a: "Within 24 hours of an emergency admission or before discharge, whichever is earlier, and at least 48 hours before a planned admission.",
      },
      {
        q: "Is there a zone-based co-payment?",
        a: "The premium varies by city tier, but the wording states that no co-payment applies when a Tier 2 customer takes treatment in a Tier 1 city.",
      },
    ],
    wording: {
      label: "HDFC ERGO my:Optima Secure policy wording (UIN HDFHLIP25041V062425)",
      url: "https://healthstatic.policybazaar.com/health-insurance/Insurer_Document/HDFC/optima-secure-revision-pw%20(1).pdf",
    },
  },
];

export function getPolicy(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
