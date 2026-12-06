// Plain-English guides to individual insurance clauses. Each guide targets one
// long-tail search and mirrors an Instagram carousel on the same clause, so
// posts can link straight to the matching page instead of the homepage.
//
// Content is plain strings (no JSX) so the rendered page and its Article /
// FAQPage JSON-LD come from one source, same as FAQS in lib/content.ts.

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  /** H1 and Article headline. */
  title: string;
  /** <title> tag; the layout template appends " — KnowUrPolicy". */
  metaTitle: string;
  description: string;
  /** The search this page is written to answer. Not rendered. */
  targetQuery: string;
  /** ISO date, shown as "Last updated" and used as dateModified. */
  updated: string;
  /** Answer-first summary shown above the fold. */
  shortAnswer: string;
  /** Representative wording, paraphrased — never one insurer's verbatim text. */
  sampleClause: string;
  sections: GuideSection[];
  checklist: string[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "health-insurance-claim-intimation",
    title: "Claim intimation: the deadline that can sink a valid health insurance claim",
    metaTitle: "Health Insurance Claim Intimation Deadline: 24 Hours Explained",
    description:
      "Most Indian health policies require you to inform the insurer within 24 hours of an emergency admission. What the claim intimation clause says, where it hides, and what to do if you're late.",
    targetQuery: "health insurance claim rejected late intimation",
    updated: "2026-11-15",
    shortAnswer:
      "Most Indian health policies require you to inform the insurer or its TPA within a set window, commonly within 24 hours of an emergency admission and at least 48–72 hours before a planned one. The exact deadline is in your policy's claims procedure section, not the exclusions. Missing it gives the insurer grounds to question the claim. But IRDA has told insurers not to reject a claim only for delay when the delay had genuine reasons, so a late claim is not automatically lost.",
    sampleClause:
      "Notice of claim: The insured person or their representative shall intimate the Company / TPA in writing within 24 hours of admission in case of emergency hospitalisation, and at least 48 hours before admission in case of planned hospitalisation. Intimation is a condition precedent to the Company's liability under this policy.",
    sections: [
      {
        heading: "What the clause actually asks for",
        paragraphs: [
          "Claim intimation simply means telling your insurer, or the third-party administrator (TPA) that handles its claims, that a hospitalisation is happening. It's a phone call, email or app request, not the claim itself. The documents and bills come later.",
          "The words that matter are the deadline and the phrase \"condition precedent\". That phrase means the insurer treats on-time intimation as a condition it can rely on before paying, which is why a missed deadline can be used to dispute an otherwise covered claim.",
        ],
      },
      {
        heading: "Where it hides in your policy",
        paragraphs: [
          "People check the exclusions list and stop there. The intimation clause sits elsewhere, usually under \"Claims Procedure\", \"Claim Intimation\" or \"General Conditions\", several pages in.",
        ],
        bullets: [
          "Search the PDF for: intimation, notice of claim, notification, condition precedent.",
          "Check two deadlines: one for emergency admission and one for planned admission.",
          "Look for a third deadline right after it: documents for reimbursement claims are often due within 15–30 days of discharge.",
        ],
      },
      {
        heading: "Cashless vs reimbursement: when it bites",
        paragraphs: [
          "In a cashless claim at a network hospital, the hospital's insurance desk sends the pre-authorisation request, and that request usually serves as your intimation. The risk is highest in reimbursement claims: a non-network hospital, an emergency admission in another city, or a family member admitted while you're busy with everything else. There, telling the insurer is entirely on you.",
        ],
      },
      {
        heading: "If you've already missed the window",
        paragraphs: [
          "Intimate anyway, as soon as you can, in writing, and explain the delay. In a 2011 circular (IRDA/HLTH/MISC/CIR/216/09/2011), IRDA told insurers not to reject a claim for delay without first ascertaining and recording the reason, and to condone delay on merit where it was beyond your control. A medical emergency, the patient being unconscious, or being admitted away from home are the kinds of reasons that fit.",
          "If the claim is still rejected, IRDAI's 2024 rules require the insurer to state the reason and the policy clause it relied on. Escalate in order: the insurer's grievance officer, then IRDAI's Bima Bharosa portal, then the Insurance Ombudsman.",
        ],
      },
    ],
    checklist: [
      "Find your policy's emergency and planned-admission intimation deadlines today and note them in your phone.",
      "Save the insurer's claims helpline and your TPA's number in your contacts, next to your policy number.",
      "For a planned procedure, intimate as soon as the admission date is fixed, not the day before.",
      "Intimate by email or the insurer's app when you can, so you have a timestamp.",
      "Write down the claim intimation or reference number you're given.",
    ],
    faqs: [
      {
        q: "What is claim intimation in health insurance?",
        a: "It is informing your insurer or its TPA that a hospitalisation is happening or has happened, within the deadline in your policy. It is separate from submitting the claim documents, which comes later.",
      },
      {
        q: "How soon do I have to inform my health insurer about hospitalisation?",
        a: "It depends on your policy wording. A common standard is within 24 hours of an emergency admission and at least 48–72 hours before a planned admission. Check the claims procedure section of your policy for your exact deadline.",
      },
      {
        q: "Can a health insurance claim be rejected for late intimation?",
        a: "An insurer can raise it, especially when the policy makes intimation a condition precedent. However, a 2011 IRDA circular tells insurers not to reject claims only for delay without ascertaining the reason, and to condone delays that were beyond the policyholder's control.",
      },
      {
        q: "Do I need to intimate separately for a cashless claim?",
        a: "At a network hospital, the hospital's pre-authorisation request to the insurer usually serves as intimation. For reimbursement claims, or if you're unsure, inform the insurer yourself and keep the reference number.",
      },
      {
        q: "What can I do if my claim was rejected for late intimation?",
        a: "Ask for the rejection in writing with the clause relied on, reply explaining why the delay happened with supporting documents, and escalate to the insurer's grievance officer, IRDAI's Bima Bharosa portal and then the Insurance Ombudsman if needed.",
      },
    ],
    sources: [
      {
        label: "IRDAI Health Department: policyholder FAQs (Master Circular on Health Insurance, 29 May 2024)",
        url: "https://irdai.gov.in/health-dept",
      },
      {
        label: "IRDA order on delay in intimation (circular dated 20 Sep 2011), via IBAI",
        url: "https://www.ibai.org/storage/media/news_letter/irdaorderdelayinintimation-1-converted_19012024-175127.pdf",
      },
    ],
  },
  {
    slug: "pre-existing-disease-waiting-period",
    title: "Pre-existing disease in health insurance: what counts, and how long you wait",
    metaTitle: "Pre-Existing Disease Waiting Period in Health Insurance (2024 IRDAI Rules)",
    description:
      "Under IRDAI's 2024 rules a pre-existing disease is one diagnosed or treated in the 36 months before your policy, and the waiting period is capped at 36 months. What counts, what to disclose, and the 5-year moratorium.",
    targetQuery: "pre existing disease waiting period health insurance india",
    updated: "2026-11-15",
    shortAnswer:
      "Under IRDAI's 2024 rules, a pre-existing disease is any condition, ailment, injury or disease that a physician diagnosed, or for which a physician recommended or gave treatment, within the 36 months before your policy started. Insurers can make you wait up to 36 months before covering it, and many policies set a shorter period. After 60 continuous months of cover, the insurer can no longer contest your policy or claims for non-disclosure, except in cases of proven fraud.",
    sampleClause:
      "Pre-existing Disease means any condition, ailment, injury or disease that is diagnosed by a physician not more than 36 months prior to the date of commencement of the policy, or for which medical advice or treatment was recommended by, or received from, a physician not more than 36 months prior to the date of commencement of the policy. Expenses related to pre-existing diseases shall be covered after 36 months of continuous coverage.",
    sections: [
      {
        heading: "What counts as pre-existing",
        paragraphs: [
          "The test is not only \"was it diagnosed?\". A condition also counts if a doctor recommended treatment or advice for it, or you received treatment, in the 36 months before the policy began. Thyroid medication you've taken for two years, a blood pressure reading your doctor told you to monitor, or a knee problem a physiotherapist treated can all qualify.",
          "Your proposal form can ask more than the definition does. Many forms ask about symptoms, tests and medicines as well as diagnoses. Whatever the form asks, answer it fully.",
        ],
      },
      {
        heading: "How long you wait",
        paragraphs: [
          "IRDAI caps every waiting period in a health policy at 36 months, the pre-existing disease waiting period included. Many policies set 24 or 12 months, and some sell an add-on that shortens it further. The number that applies to you is in your policy schedule or the waiting-periods section, often listed next to the 30-day initial waiting period and a separate list of specific diseases with their own waiting periods.",
          "Policies written before April 2024 may still say 48 months. If yours does, ask your insurer whether the 36-month cap applies from your next renewal.",
        ],
      },
      {
        heading: "Why disclosure matters more than the waiting period",
        paragraphs: [
          "Hiding a condition doesn't skip the waiting period. It puts the whole policy at risk. If the insurer finds a condition you should have disclosed, it can reject the claim and, in the first five years, contest the policy itself.",
          "Disclosed and waited out, a pre-existing condition becomes covered like anything else. Undisclosed, it stays a reason to dispute claims until the moratorium.",
        ],
      },
      {
        heading: "The 5-year moratorium",
        paragraphs: [
          "After 60 continuous months of coverage, IRDAI's rules say no policy or claim can be contested on grounds of non-disclosure or misrepresentation, except for established fraud. If you increase your sum insured later, the extra amount starts its own 60-month clock from the date of the increase.",
        ],
      },
    ],
    checklist: [
      "Find the pre-existing disease waiting period in your policy and note when it ends.",
      "Check whether your policy wording says 36 or 48 months, and ask your insurer if it's the older one.",
      "When buying or porting, list every diagnosis, ongoing medicine and doctor-advised treatment from the last 36 months.",
      "Answer every symptom and test question on the proposal form, not just the diagnosis questions.",
      "Keep cover continuous: a break can restart waiting periods and the 60-month moratorium.",
    ],
    faqs: [
      {
        q: "What is a pre-existing disease in health insurance in India?",
        a: "Under IRDAI's 2024 rules, it is any condition, ailment, injury or disease diagnosed by a physician, or for which a physician recommended or gave treatment, within 36 months before the policy started.",
      },
      {
        q: "What is the maximum waiting period for pre-existing diseases?",
        a: "36 months. IRDAI's Master Circular on Health Insurance (May 2024) caps every waiting period in a health policy at 36 months. Many policies set a shorter period.",
      },
      {
        q: "What happens if I don't disclose a pre-existing condition?",
        a: "The insurer can reject claims linked to it and, within the first 60 months of continuous cover, contest the policy for non-disclosure. Disclosing it means you wait out the waiting period and are then covered.",
      },
      {
        q: "What is the moratorium period in health insurance?",
        a: "After 60 continuous months of coverage, the insurer cannot contest the policy or a claim on grounds of non-disclosure or misrepresentation, except for established fraud. An increased sum insured gets its own 60 months from the date of the increase.",
      },
      {
        q: "Does the 36-month rule apply to policies bought before 2024?",
        a: "Older policy wordings may still say 48 months. Check your current policy schedule and ask your insurer whether the 36-month cap applies at your next renewal.",
      },
    ],
    sources: [
      {
        label: "IRDAI Health Department: policyholder FAQs (Master Circular on Health Insurance, 29 May 2024)",
        url: "https://irdai.gov.in/health-dept",
      },
      {
        label: "Business Today: IRDAI reduces pre-existing disease waiting period from 4 to 3 years",
        url: "https://www.businesstoday.in/personal-finance/insurance/story/irdai-reduces-pre-existing-disease-waiting-period-from-4-to-3-years-here-is-what-existing-policyholders-should-know-425325-2024-04-12",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function formatGuideDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
