// Digital products sold on /store. Each one is rendered to PDF on demand
// (lib/ProductPdf.tsx) after a verified Razorpay payment, so editing the
// content here updates every future download.
//
// Rules for this content (same as the guides): explain what the rules and
// clauses say, cite the source, never tell the buyer which policy to buy or
// promise a claim outcome. Facts come from lib/guides.ts sources plus the
// IRDAI Master Circular on Health Insurance (29 May 2024) and the Insurance
// Ombudsman Rules, 2017 (as amended). Re-check when IRDAI issues new rules.

export type ProductBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: string[] }
  | { kind: "template"; title: string; body: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };

export type ProductSection = { heading: string; blocks: ProductBlock[] };

export type DigitalProduct = {
  /** Used in URLs and as the Razorpay/payments product key `kit_<slug>`. */
  slug: "claim" | "compare" | "renewal" | "bundle";
  name: string;
  tagline: string;
  priceInr: number;
  /** Shown on the store card. */
  includes: string[];
  pages: string;
  /** Sections rendered into the PDF. The bundle reuses the others. */
  sections: ProductSection[];
  sources: { label: string; url: string }[];
};

const IRDAI_HEALTH = {
  label: "IRDAI Health Department: Master Circular on Health Insurance (29 May 2024) and policyholder FAQs",
  url: "https://irdai.gov.in/health-dept",
};
const OMBUDSMAN = {
  label: "Council for Insurance Ombudsmen: how to lodge a complaint",
  url: "https://www.cioins.co.in/Procedure/",
};
const OMBUDSMAN_RULES = {
  label: "Insurance Ombudsman Rules, 2017 (as amended), Department of Financial Services",
  url: "https://financialservices.gov.in/beta/sites/default/files/2025-09/The-Insurance-Ombudsman-Rules-2017%20-Last-amended-on-18.5.2021.pdf",
};
const BIMA_BHAROSA = {
  label: "IRDAI Bima Bharosa grievance portal",
  url: "https://bimabharosa.irdai.gov.in/",
};
const PORTABILITY = {
  label: "Policyholder.gov.in (IRDAI): Portability of health insurance",
  url: "https://policyholder.gov.in/portability-of-health-insurance",
};
const STANDARD_DEFS = {
  label: "IRDAI standard definitions of health insurance terms",
  url: "https://www.healthindiatpa.com/Downloads/IRDA_Standard_Definitions.pdf",
};

const CLAIM_SECTIONS: ProductSection[] = [
  {
    heading: "How to use this kit",
    blocks: [
      {
        kind: "p",
        text: "This kit walks you through a health insurance claim in India, from the day of admission to escalation if the claim is cut or rejected. Keep it with your policy documents. Fill the blanks in the templates and send them by email so you have a dated record.",
      },
      {
        kind: "note",
        text: "This is general information about IRDAI rules and common policy wording, not legal or insurance advice. Your policy wording and your insurer's claim procedure take priority. When in doubt, ask the insurer or TPA in writing.",
      },
    ],
  },
  {
    heading: "1. Before anything happens: 10-minute prep",
    blocks: [
      {
        kind: "list",
        items: [
          "Save your policy number, insurer name, TPA name and the 24x7 claims helpline in your phone and with one family member.",
          "Download the policy wording PDF and the policy schedule (the page with your sum insured, room rent limit and co-pay).",
          "Note your claim intimation deadline from the claims procedure section. Commonly: within 24 hours of an emergency admission and at least 48–72 hours before a planned one.",
          "Check whether your usual hospitals are in the insurer's network (cashless) list.",
          "Write down your room rent limit per day and any co-payment percentage. You will need them at the admission desk.",
        ],
      },
    ],
  },
  {
    heading: "2. Cashless claim: step by step",
    blocks: [
      {
        kind: "steps",
        items: [
          "At admission, show your health card or policy number at the hospital's insurance (TPA) desk.",
          "The hospital sends a pre-authorisation request to the insurer/TPA. Ask the desk for a copy or the request number.",
          "IRDAI's May 2024 Master Circular requires insurers to decide on a cashless authorisation request within 1 hour of receiving it.",
          "Pick a room within your policy's room rent limit. A costlier room can make other room-linked charges payable only in proportion (proportionate deduction).",
          "At discharge, the hospital sends the final bill. The circular requires the insurer to give final authorisation within 3 hours of the hospital's request, and the policyholder should not be made to wait for discharge.",
          "Before you sign the discharge papers, ask for the itemised final bill and the insurer's approval letter showing what was paid and what was deducted.",
        ],
      },
    ],
  },
  {
    heading: "3. Reimbursement claim: step by step",
    blocks: [
      {
        kind: "steps",
        items: [
          "Inform the insurer/TPA within the deadline in your policy, even if you will claim later. Use the intimation template below.",
          "Pay the hospital and collect every original document on the checklist in section 4.",
          "Submit the claim form and documents within the deadline in your policy. Reimbursement documents are often due within 15–30 days of discharge.",
          "Keep scans of everything you send, and note the date and how you sent it.",
          "If the insurer asks for more documents, reply in writing and keep a copy.",
          "If the claim is rejected or cut, ask for the decision in writing with the reason and the policy clause relied on. IRDAI's 2024 rules require the insurer to state both.",
        ],
      },
    ],
  },
  {
    heading: "4. Document checklist (reimbursement)",
    blocks: [
      {
        kind: "table",
        head: ["Document", "Original or copy", "Got it?"],
        rows: [
          ["Signed claim form (insurer's format)", "Original", "☐"],
          ["Policy copy / health card", "Copy", "☐"],
          ["Discharge summary", "Original", "☐"],
          ["Final hospital bill, itemised", "Original", "☐"],
          ["Payment receipts", "Original", "☐"],
          ["Pharmacy bills with prescriptions", "Original", "☐"],
          ["Investigation / lab reports with bills", "Original or copy", "☐"],
          ["Doctor's first consultation note / referral", "Copy", "☐"],
          ["Implant sticker or invoice (if any)", "Original", "☐"],
          ["FIR or medico-legal certificate (accidents)", "Copy", "☐"],
          ["ID proof and cancelled cheque / bank details", "Copy", "☐"],
          ["KYC form if the insurer asks for it", "Original", "☐"],
        ],
      },
      {
        kind: "note",
        text: "Your insurer's list may differ slightly. Check the claim form or the claims section of your policy wording.",
      },
    ],
  },
  {
    heading: "5. Templates",
    blocks: [
      {
        kind: "template",
        title: "A. Claim intimation (email to insurer / TPA)",
        body: "Subject: Claim intimation – Policy no. [POLICY NUMBER] – [PATIENT NAME]\n\nDear Claims Team,\n\nI am informing you of a hospitalisation under the above policy.\n\nPatient: [NAME], member ID [ID]\nHospital: [HOSPITAL NAME, CITY]\nDate of admission: [DATE] ([emergency / planned])\nReason for admission (as per doctor): [DIAGNOSIS / PROCEDURE]\nClaim type: [cashless / reimbursement]\n\nPlease register this claim and share the claim reference number. I will submit documents within the period stated in the policy.\n\nRegards,\n[YOUR NAME], [PHONE]",
      },
      {
        kind: "template",
        title: "B. Late intimation explanation",
        body: "Subject: Reason for delayed intimation – Claim [NUMBER] / Policy [NUMBER]\n\nDear Claims Team,\n\nThe hospitalisation of [PATIENT] on [DATE] was intimated on [DATE]. The delay was because [GENUINE REASON, e.g. emergency surgery at night, patient was alone, hospital in another city]. I attach [EVIDENCE, e.g. admission note with time, doctor's certificate].\n\nI request that the claim be assessed on merits.\n\nRegards,\n[NAME]",
      },
      {
        kind: "template",
        title: "C. Asking for reasons after a rejection or deduction",
        body: "Subject: Request for written reasons – Claim [NUMBER] / Policy [NUMBER]\n\nDear Sir/Madam,\n\nMy claim [NUMBER] dated [DATE] was [rejected / partly settled for ₹AMOUNT against ₹AMOUNT claimed]. Please share in writing the specific reason and the policy clause relied on for each rejected or deducted amount, with the calculation.\n\nRegards,\n[NAME]",
      },
      {
        kind: "template",
        title: "D. Grievance to the insurer's grievance officer",
        body: "Subject: Grievance – Claim [NUMBER] / Policy [NUMBER]\n\nDear Grievance Redressal Officer,\n\nI am not satisfied with the decision on claim [NUMBER] communicated on [DATE].\n\nWhat was decided: [rejected / ₹AMOUNT deducted for REASON GIVEN]\nWhy I disagree: [e.g. the condition was not pre-existing as per the policy definition; the room rent was within the limit; the delay had genuine reasons]\nWhat I attach: [LIST]\nWhat I am asking for: [payment of ₹AMOUNT / review of the decision]\n\nPlease acknowledge this grievance and reply in writing.\n\nRegards,\n[NAME], [PHONE], [EMAIL]",
      },
    ],
  },
  {
    heading: "6. If the answer is still no: escalation ladder",
    blocks: [
      {
        kind: "steps",
        items: [
          "Insurer's grievance officer: send template D. Keep the acknowledgement or ticket number.",
          "IRDAI Bima Bharosa: if the insurer does not reply within 30 days, or you are not satisfied, you can register the grievance on IRDAI's Bima Bharosa portal (bimabharosa.irdai.gov.in).",
          "Insurance Ombudsman: if the insurer's reply does not resolve it, or there is no reply within 30 days of your written complaint, you can complain to the Insurance Ombudsman for your area. The complaint must be made within 1 year of the insurer's rejection, and the Ombudsman handles claims up to ₹50 lakh. There is no fee.",
          "Consumer commission or court: you can also approach a consumer commission. The Ombudsman will not take up a matter already pending before a court or consumer forum.",
        ],
      },
      {
        kind: "note",
        text: "Write to the insurer first. The Ombudsman needs proof that you complained to the insurer and were rejected, not satisfied, or got no reply within 30 days.",
      },
    ],
  },
  {
    heading: "7. Claim log",
    blocks: [
      {
        kind: "table",
        head: ["Date", "Who you contacted", "How (email/call)", "Reference no.", "What they said / next step"],
        rows: [
          ["", "", "", "", ""],
          ["", "", "", "", ""],
          ["", "", "", "", ""],
          ["", "", "", "", ""],
          ["", "", "", "", ""],
          ["", "", "", "", ""],
        ],
      },
    ],
  },
];

const COMPARE_SECTIONS: ProductSection[] = [
  {
    heading: "How to use this workbook",
    blocks: [
      {
        kind: "p",
        text: "Comparing health policies on premium alone hides the clauses that decide how much of a hospital bill you actually get back. Open each policy's wording and schedule, find each item below, and write what it says in the table. Then read the notes on what each clause means.",
      },
      {
        kind: "note",
        text: "This workbook explains what to look for. It does not recommend a policy. Your needs, health history and budget decide what suits you.",
      },
    ],
  },
  {
    heading: "1. Side-by-side comparison table",
    blocks: [
      {
        kind: "table",
        head: ["Clause", "Where to find it", "Policy A", "Policy B", "Policy C"],
        rows: [
          ["Insurer and plan name, UIN", "Schedule / first page", "", "", ""],
          ["Sum insured and premium", "Schedule", "", "", ""],
          ["Room rent limit per day", "Schedule / benefits table", "", "", ""],
          ["ICU limit per day", "Benefits table", "", "", ""],
          ["Co-payment %", "Schedule / co-pay clause", "", "", ""],
          ["Initial waiting period", "Exclusions (Excl03 or similar)", "", "", ""],
          ["Pre-existing disease wait", "Exclusions (Excl01)", "", "", ""],
          ["Specific illness wait (list)", "Exclusions (Excl02)", "", "", ""],
          ["Sub-limits (cataract, etc.)", "Benefits table / annexure", "", "", ""],
          ["Pre- and post-hospitalisation days", "Benefits", "", "", ""],
          ["Day-care procedures covered", "Benefits / annexure", "", "", ""],
          ["Restoration / recharge of sum insured", "Benefits", "", "", ""],
          ["No-claim bonus", "Benefits", "", "", ""],
          ["Claim intimation deadline", "Claims procedure", "", "", ""],
          ["Network hospitals near you", "Insurer website", "", "", ""],
        ],
      },
    ],
  },
  {
    heading: "2. What each clause means",
    blocks: [
      {
        kind: "list",
        items: [
          "Room rent limit: a per-day cap, often 1% of the sum insured for a room and 2% for ICU. Taking a costlier room can make other room-linked charges payable only in the same proportion (proportionate deduction). IRDAI's 2020 rules bar applying that ratio to pharmacy and consumables, implants, diagnostics and ICU charges.",
          "Co-payment: you pay a fixed share of every admissible claim. With 20% co-pay on a ₹2 lakh claim you pay ₹40,000. Common in senior citizen plans (often 10–20%); some policies apply it only above an age or in a costlier city zone.",
          "Initial waiting period: illness is usually not covered in the first 30 days; accidents typically are from day one.",
          "Pre-existing disease: anything a doctor diagnosed or treated in the 36 months before the policy started. IRDAI caps every waiting period at 36 months; many policies set less.",
          "Specific illness list: conditions such as hernia, cataract and joint replacement covered only after a waiting period, often 24 months.",
          "Sub-limits: a rupee or percentage cap on a named treatment, regardless of your sum insured.",
          "Restoration: refills the sum insured after it is used up in a year. Check whether it applies to the same illness and the same person.",
          "Claim intimation: how fast you must tell the insurer. Commonly 24 hours after an emergency admission and 48–72 hours before a planned one.",
        ],
      },
    ],
  },
  {
    heading: "3. Questions to ask the insurer or agent in writing",
    blocks: [
      {
        kind: "list",
        items: [
          "Is there any room rent, ICU or room-category limit? If yes, what exactly is it in rupees for my sum insured?",
          "Is there any co-payment, including by age or city zone?",
          "Which named treatments have sub-limits, and how much?",
          "What are the waiting periods for pre-existing diseases and for the specific illness list?",
          "Which of my existing conditions will be treated as pre-existing, and how should I disclose them?",
          "Which hospitals near my home are in the cashless network?",
        ],
      },
      {
        kind: "note",
        text: "Ask for answers by email so you have them in writing. A sales call is not part of your contract; the policy wording is.",
      },
    ],
  },
];

const RENEWAL_SECTIONS: ProductSection[] = [
  {
    heading: "How to use this checklist",
    blocks: [
      {
        kind: "p",
        text: "Use this 30–60 days before your health policy renews: to check what changed, decide whether to keep, upgrade or port, and avoid a break in cover that can restart waiting periods.",
      },
      {
        kind: "note",
        text: "General information on IRDAI rules, not insurance advice. Confirm every detail with your insurer in writing before you act.",
      },
    ],
  },
  {
    heading: "1. 60 days before renewal",
    blocks: [
      {
        kind: "list",
        items: [
          "☐ Find your renewal date and the premium quoted for next year.",
          "☐ Re-read your schedule: sum insured, room rent limit, co-pay, members covered.",
          "☐ List any illness diagnosed or treated this year. Ask the insurer in writing whether anything needs to be declared at renewal.",
          "☐ Note how many months of continuous cover you have. After 60 continuous months, the insurer cannot contest the policy or claims for non-disclosure, except proven fraud.",
          "☐ Check if the insurer has changed the product (new version or UIN) and ask for the revised wording.",
        ],
      },
    ],
  },
  {
    heading: "2. Thinking of porting to another insurer",
    blocks: [
      {
        kind: "steps",
        items: [
          "Apply to the new insurer at least 45 days before your renewal date (and not earlier than 60 days). Insurers may consider later requests but don't have to.",
          "Ask the new insurer to confirm in writing how much waiting-period credit you will get for time already served. Credit is generally limited to the previous sum insured (and bonus); a higher sum insured can carry fresh waits on the extra amount.",
          "Disclose your full medical history on the new proposal form, exactly as asked.",
          "Do not let your current policy lapse until the new one is issued. Pay the current renewal if the port isn't confirmed in time.",
          "Compare both wordings clause by clause (room rent, co-pay, sub-limits, waits) before you switch.",
        ],
      },
    ],
  },
  {
    heading: "3. On renewal day",
    blocks: [
      {
        kind: "list",
        items: [
          "☐ Pay before the due date. Many policies allow a grace period, but check whether claims during the grace period are covered.",
          "☐ Download the renewed schedule and check names, ages, sum insured and no-claim bonus.",
          "☐ Save the new policy PDF where your family can find it.",
          "☐ Update your claim intimation deadline and helpline number in your phone.",
        ],
      },
    ],
  },
  {
    heading: "4. Red flags at renewal",
    blocks: [
      {
        kind: "list",
        items: [
          "A new room rent cap, co-pay or sub-limit that wasn't in last year's schedule.",
          "A member dropped or a sum insured changed without your request.",
          "A large premium jump without explanation. Ask the insurer for the reason in writing.",
          "Being told to buy a 'new' policy instead of renewing. A fresh policy can restart waiting periods.",
        ],
      },
    ],
  },
];

export const PRODUCTS: DigitalProduct[] = [
  {
    slug: "claim",
    name: "Health Insurance Claim Kit",
    tagline: "Everything you need from admission to Ombudsman, with ready-to-send templates.",
    priceInr: 149,
    includes: [
      "Cashless and reimbursement claims, step by step",
      "Document checklist so nothing gets a claim held up",
      "4 email templates: intimation, late intimation, asking for reasons, grievance",
      "Escalation ladder: grievance officer → Bima Bharosa → Ombudsman",
      "Claim log to track every call and email",
    ],
    pages: "5 pages, PDF",
    sections: CLAIM_SECTIONS,
    sources: [IRDAI_HEALTH, BIMA_BHAROSA, OMBUDSMAN, OMBUDSMAN_RULES],
  },
  {
    slug: "compare",
    name: "Policy Comparison Workbook",
    tagline: "Compare up to 3 health policies on the clauses that decide your payout, not just premium.",
    priceInr: 99,
    includes: [
      "15-row side-by-side table with where to find each clause",
      "Plain-English meaning of room rent, co-pay, waits, sub-limits and more",
      "6 questions to ask the insurer or agent in writing",
    ],
    pages: "3 pages, printable PDF",
    sections: COMPARE_SECTIONS,
    sources: [IRDAI_HEALTH, STANDARD_DEFS],
  },
  {
    slug: "renewal",
    name: "Renewal & Portability Checklist",
    tagline: "What to check 60 days before renewal, and how to port without losing waiting-period credit.",
    priceInr: 49,
    includes: [
      "60-day, port and renewal-day checklists",
      "Portability timeline and what to get in writing",
      "Red flags to look for at renewal",
    ],
    pages: "2 pages, PDF",
    sections: RENEWAL_SECTIONS,
    sources: [IRDAI_HEALTH, PORTABILITY],
  },
  {
    slug: "bundle",
    name: "Complete Health Insurance Toolkit",
    tagline: "All three: Claim Kit, Comparison Workbook and Renewal Checklist in one PDF.",
    priceInr: 199,
    includes: [
      "Health Insurance Claim Kit (₹149)",
      "Policy Comparison Workbook (₹99)",
      "Renewal & Portability Checklist (₹49)",
      "Save ₹98 versus buying separately",
    ],
    pages: "9 pages, PDF",
    sections: [
      ...CLAIM_SECTIONS.map((s) => ({ ...s, heading: `Claim Kit · ${s.heading}` })),
      ...COMPARE_SECTIONS.map((s) => ({ ...s, heading: `Comparison Workbook · ${s.heading}` })),
      ...RENEWAL_SECTIONS.map((s) => ({ ...s, heading: `Renewal Checklist · ${s.heading}` })),
    ],
    sources: [IRDAI_HEALTH, BIMA_BHAROSA, OMBUDSMAN, OMBUDSMAN_RULES, PORTABILITY, STANDARD_DEFS],
  },
];

export const productKey = (slug: DigitalProduct["slug"]) => `kit_${slug}` as const;

export function getProductByKey(key: unknown): DigitalProduct | undefined {
  if (typeof key !== "string" || !key.startsWith("kit_")) return undefined;
  return PRODUCTS.find((p) => p.slug === key.slice(4));
}

export type ProductKey = `kit_${DigitalProduct["slug"]}`;
