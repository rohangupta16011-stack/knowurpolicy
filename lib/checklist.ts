// "7 clauses to check before you renew" — the email-only lead offer for
// visitors who don't have their policy PDF to hand. Every line restates a
// fact already published in lib/guides.ts or lib/policies.ts; update those
// first and keep this in step. No advice on which policy to buy.

export type ChecklistItem = {
  title: string;
  check: string;
  href: string;
};

export const CHECKLIST: ChecklistItem[] = [
  {
    title: "Room rent limit",
    check:
      "Look for a per-day cap, often 1% of the sum insured for a room and 2% for ICU. A pricier room can shrink other parts of the bill in the same ratio (proportionate deduction).",
    href: "/guides/room-rent-limit-proportionate-deduction",
  },
  {
    title: "Co-payment",
    check:
      "Check if you pay a fixed share of every claim (10–20% is common in senior citizen plans), and whether it kicks in only above an age or in a costlier city zone.",
    href: "/guides/co-payment-health-insurance",
  },
  {
    title: "Pre-existing disease wait",
    check:
      "Anything a doctor diagnosed or treated in the 36 months before the policy started counts. Insurers can make you wait up to 36 months to cover it; many set less.",
    href: "/guides/pre-existing-disease-waiting-period",
  },
  {
    title: "Specific-illness waiting list",
    check:
      "Many policies list conditions such as hernia, cataract and joint replacement that are covered only after a waiting period, often 24 months. Find the list in your wording.",
    href: "/policies",
  },
  {
    title: "Initial waiting period",
    check:
      "New policies usually don't cover illness in the first 30 days. Accidents are typically covered from day one.",
    href: "/policies",
  },
  {
    title: "Claim intimation deadline",
    check:
      "Note how fast you must tell the insurer: commonly within 24 hours of an emergency admission and 48–72 hours before a planned one.",
    href: "/guides/health-insurance-claim-intimation",
  },
  {
    title: "Continuous cover (60-month moratorium)",
    check:
      "After 60 months of continuous cover, the insurer can't contest your policy or claims for non-disclosure, except proven fraud. A break in cover can restart waiting periods and the moratorium.",
    href: "/guides/pre-existing-disease-waiting-period",
  },
];
