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
    metaTitle: "Claim Intimation Deadline: The 24-Hour Rule",
    description:
      "Most Indian health policies require you to tell the insurer within 24 hours of an emergency admission. Where the clause hides and what to do if you're late.",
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
    metaTitle: "Pre-Existing Disease Waiting Period (IRDAI)",
    description:
      "Under IRDAI's 2024 rules, a pre-existing disease is one diagnosed or treated in the 36 months before your policy, and the wait is capped at 36 months.",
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
  {
    slug: "room-rent-limit-proportionate-deduction",
    title: "Room rent limit: how a small cap cuts your whole hospital bill",
    metaTitle: "Room Rent Limit & Proportionate Deduction",
    description:
      "A 1% room rent cap doesn't just limit the room. Pick a costlier room and the insurer cuts surgeon, nursing and doctor fees in the same ratio. How it works.",
    targetQuery: "room rent limit proportionate deduction health insurance",
    updated: "2026-12-09",
    shortAnswer:
      "A room rent limit caps how much your health policy pays per day for the hospital room, often 1% of the sum insured for a normal room and 2% for ICU. If you take a room that costs more than the cap, many policies don't just make you pay the room difference: they cut other room-linked charges, such as surgeon, nursing and doctor fees, in the same ratio. This is called proportionate deduction. Under IRDAI's 2020 rules it cannot be applied to pharmacy and consumables, implants and medical devices, diagnostics, or ICU charges, or at hospitals that bill the same regardless of room category.",
    sampleClause:
      "Room, boarding and nursing expenses are payable up to 1% of the sum insured per day. If the insured person occupies a room category with a higher rent than eligible, all associated medical expenses shall be payable in the same proportion as the eligible room rent bears to the actual room rent.",
    sections: [
      {
        heading: "What the clause actually does",
        paragraphs: [
          "The first half of the clause is a simple cap: the policy pays room rent up to a limit per day. The second half is the expensive part. Hospitals charge more for surgery, nursing and doctor visits when you're in a pricier room, so insurers reduce those \"associated medical expenses\" by the same ratio as your room overshoot.",
          "The ratio is eligible room rent divided by actual room rent. If you're eligible for ₹5,000 a day and take a ₹8,000 room, the ratio is 5,000 ÷ 8,000 = 62.5%. The insurer pays 62.5% of the room and of every associated charge.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Take a ₹5 lakh policy with a 1% room rent cap, so ₹5,000 a day. You're admitted for 3 days in an ₹8,000 single room. Illustrative bill:",
        ],
        bullets: [
          "Room rent: ₹24,000 (3 days × ₹8,000)",
          "Surgeon, nursing and consultation fees: ₹76,000",
          "Medicines, implants and diagnostic tests: ₹50,000",
          "Total bill: ₹1,50,000",
          "Associated expenses (room + fees) = ₹1,00,000, paid at 62.5% = ₹62,500",
          "Medicines, implants and diagnostics are not cut: ₹50,000 paid in full",
          "Insurer pays ₹1,12,500. You pay ₹37,500, though the room overshoot alone was only ₹9,000.",
        ],
      },
      {
        heading: "What can't be cut",
        paragraphs: [
          "In June 2020 IRDAI changed its product filing guidelines so that pharmacy and consumables, implants and medical devices, and diagnostics are not treated as associated medical expenses, so they can't be proportionately deducted. Insurers were also told not to apply proportionate deduction to ICU charges, or at hospitals that don't charge differently by room category.",
          "If a claim settlement letter shows a ratio cut on medicines, stents, lab tests or an ICU stay, ask the insurer in writing which clause it relied on.",
        ],
      },
      {
        heading: "Where it hides in your policy",
        paragraphs: [
          "Room rent limits sit in the policy schedule or the \"Benefits\" table, and the proportionate deduction wording is often in a footnote or under \"Sub-limits\" or \"Conditions\". The plan variant matters more than the product name: the same insurer can sell one version with no room cap and a cheaper \"Lite\" version with a 1% cap.",
        ],
        bullets: [
          "Search the PDF for: room rent, room category, proportionate, associated medical expenses, single private room.",
          "Check whether the limit is a rupee figure, a % of sum insured, or a room type (\"single private AC room\").",
          "Check the ICU limit separately; it is often 2% of the sum insured.",
        ],
      },
    ],
    checklist: [
      "Find your policy's room rent limit and write the rupee figure per day in your phone.",
      "At admission, ask the hospital desk for the daily rent of each room category and pick one within your limit.",
      "If only a costlier room is free, ask for it in writing that it was the only room available, and ask the insurer how it will be treated.",
      "At renewal or porting, compare plans with \"no room rent limit\" or \"any room\"; the premium difference is often smaller than one proportionate cut.",
      "Check your claim settlement letter for ratio cuts on medicines, implants, tests or ICU, which IRDAI rules don't allow.",
    ],
    faqs: [
      {
        q: "What is a room rent limit in health insurance?",
        a: "It is the maximum your policy pays per day for the hospital room, set as a rupee amount, a percentage of the sum insured (commonly 1% for a normal room and 2% for ICU), or a room type such as a single private room.",
      },
      {
        q: "What is proportionate deduction?",
        a: "If you take a room costing more than your limit, the insurer pays room-linked charges such as surgeon, nursing and doctor fees in the same ratio as your eligible rent to the actual rent. A ₹5,000 limit and an ₹8,000 room means those charges are paid at 62.5%.",
      },
      {
        q: "Is proportionate deduction applied to medicines and implants?",
        a: "No. IRDAI's 2020 changes to its health product filing guidelines say pharmacy and consumables, implants and medical devices, and diagnostics are not associated medical expenses, so they cannot be proportionately deducted.",
      },
      {
        q: "Does proportionate deduction apply to ICU stays?",
        a: "IRDAI told insurers not to apply proportionate deduction to ICU charges. Your policy may still have a separate ICU rent limit, often 2% of the sum insured per day.",
      },
      {
        q: "How do I avoid proportionate deduction?",
        a: "Choose a room within your limit, or buy or port to a plan with no room rent limit. Check the plan variant carefully, because the same product can come in versions with and without a cap.",
      },
    ],
    sources: [
      {
        label: "Business Standard: out-of-pocket expenses to fall after new IRDAI guidelines (June 2020)",
        url: "https://www.business-standard.com/article/companies/out-of-pocket-expenses-of-policyholders-to-fall-after-new-irdai-guidelines-120061200007_1.html",
      },
      {
        label: "TeamLease RegTech: IRDAI modifies product filing guidelines on proportionate deductions",
        url: "https://teamleaseregtech.com/updates/article/9425/irdai-modifies-the-guidelines-on-product-filing-in-health-insurance-bu/",
      },
      {
        label: "IRDAI Health Department: policyholder FAQs",
        url: "https://irdai.gov.in/health-dept",
      },
    ],
  },
  {
    slug: "co-payment-health-insurance",
    title: "Co-payment: the clause that makes you pay a share of every claim",
    metaTitle: "Co-Payment in Health Insurance, Explained",
    description:
      "A 20% co-pay means you pay 20% of every admissible claim yourself, cashless or not. How co-pay works, where it hides, and how it differs from a deductible.",
    targetQuery: "co payment in health insurance meaning",
    updated: "2026-12-12",
    shortAnswer:
      "Co-payment (co-pay) is a cost-sharing clause: you pay a fixed percentage of every admissible claim and the insurer pays the rest. With a 20% co-pay on a ₹2 lakh admissible claim, you pay ₹40,000. It applies to cashless and reimbursement claims alike, and it does not reduce your sum insured. Co-pay is common in senior citizen plans (often 10–20%), and some policies add it only in certain cases, such as treatment in a costlier city zone or above a certain age. Some insurers let you remove it for a higher premium.",
    sampleClause:
      "Co-payment: Each admissible claim under this policy shall be subject to a co-payment of 20%, which shall be borne by the insured person. The co-payment shall apply after all other applicable limits and deductions, and shall not reduce the sum insured.",
    sections: [
      {
        heading: "What the clause actually does",
        paragraphs: [
          "IRDAI's standard definitions describe co-payment as a cost-sharing requirement where the insured person bears a specified percentage of the admissible claim amount, and it does not reduce the sum insured. In plain terms: for every claim, a fixed share comes out of your pocket.",
          "The key word is \"admissible\". The co-pay is worked out on what the insurer has agreed to pay, after non-payable items, sub-limits and any room rent cut. So co-pay stacks on top of every other deduction rather than replacing them.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Take a senior citizen plan with a 20% co-pay. The hospital bill is ₹2,30,000. Illustrative claim:",
        ],
        bullets: [
          "Hospital bill: ₹2,30,000",
          "Non-payable items (gloves, admission kit, etc.): ₹30,000, not paid",
          "Admissible claim: ₹2,00,000",
          "Co-pay at 20%: ₹40,000, paid by you",
          "Insurer pays ₹1,60,000. You pay ₹70,000 in total (₹30,000 non-payables + ₹40,000 co-pay).",
        ],
      },
      {
        heading: "Co-pay vs deductible",
        paragraphs: [
          "They sound alike but work differently. A deductible is a fixed rupee amount you pay before the insurer pays anything, for example the first ₹50,000 in a year. A co-pay is a percentage of every claim, with no upper limit, so it grows as the bill grows.",
          "On a big claim, a 20% co-pay can cost far more than a fixed deductible. That's why some advisers suggest a deductible over a co-pay when choosing a cheaper senior plan.",
        ],
      },
      {
        heading: "Where it hides in your policy",
        paragraphs: [
          "Co-pay is usually listed in the policy schedule or the benefits table, but conditional co-pays are often buried in the claims or general conditions section.",
        ],
        bullets: [
          "Search the PDF for: co-payment, co-pay, cost sharing, zone, age at entry.",
          "Age-based co-pay: applies once the insured person is above a certain age, or for people who joined above that age.",
          "Zone-based co-pay: applies if you buy at a cheaper city's rate and get treated in a costlier city.",
          "Network co-pay: some plans add a co-pay for treatment at a non-network hospital.",
        ],
      },
    ],
    checklist: [
      "Find the co-pay percentage in your policy schedule and note which situations trigger it.",
      "Check for conditional co-pays: age, zone, non-network hospital or specific diseases.",
      "Work out what your share would be on a ₹2–3 lakh claim, so the number isn't a surprise.",
      "At renewal, ask your insurer whether the co-pay can be waived and what that adds to the premium.",
      "On a claim settlement letter, check that the co-pay was applied to the admissible amount, not the full bill.",
    ],
    faqs: [
      {
        q: "What is co-payment in health insurance?",
        a: "It is a clause where you pay a fixed percentage of every admissible claim yourself. With a 20% co-pay, the insurer pays 80% of the admissible amount and you pay 20%.",
      },
      {
        q: "Does co-payment apply to cashless claims?",
        a: "Yes. If your policy has a co-pay, it applies to cashless and reimbursement claims alike. At a cashless discharge, the hospital collects your share from you.",
      },
      {
        q: "Does co-payment reduce my sum insured?",
        a: "No. IRDAI's standard definition says a co-payment does not reduce the sum insured. Only the amount the insurer actually pays counts against it.",
      },
      {
        q: "Is co-payment compulsory for senior citizens?",
        a: "Not always. Many senior citizen plans include a co-pay, commonly 10–20%, but some plans have none or let you remove it for a higher premium. Check your plan's wording.",
      },
      {
        q: "What's the difference between co-pay and a deductible?",
        a: "A deductible is a fixed rupee amount you pay before the insurer pays. A co-pay is a percentage of every claim, so it rises as the bill rises.",
      },
    ],
    sources: [
      {
        label: "IRDA standard definitions of terms in health insurance (2013), co-payment",
        url: "https://www.healthindiatpa.com/Downloads/IRDA_Standard_Definitions.pdf",
      },
      {
        label: "Business Standard: what is the co-pay option in senior citizen health insurance (Aug 2024)",
        url: "https://www.business-standard.com/finance/personal-finance/what-is-the-co-pay-option-in-senior-citizen-health-insurance-124081401070_1.html",
      },
      {
        label: "Business Standard: prefer deductible over co-pay in senior citizen health cover",
        url: "https://www.business-standard.com/finance/personal-finance/prefer-deductible-over-co-pay-in-senior-citizen-health-insurance-cover-123100901045_1.html",
      },
      {
        label: "IRDAI Health Department: policyholder FAQs",
        url: "https://irdai.gov.in/health-dept",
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
