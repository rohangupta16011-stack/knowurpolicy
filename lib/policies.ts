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
  {
    slug: "star-health-comprehensive",
    insurer: "Star Health",
    name: "Star Comprehensive",
    uin: "SHAHLIP26044V092526",
    title: "Star Health Comprehensive: waiting periods, room rent and the clauses to check",
    metaTitle: "Star Comprehensive Waiting Period, Room Rent & Co-payment Explained",
    description:
      "What the Star Comprehensive Insurance Policy wording (V.24) says about the pre-existing disease waiting period, the PED buy-back, room rent, the age-61 co-payment and claim deadlines, with clause numbers.",
    targetQuery: "star comprehensive policy waiting period",
    updated: "2026-12-06",
    shortAnswer:
      "Under the V.24 wording, pre-existing diseases are covered after 36 months, or 12 months if you bought the PED buy-back at your first purchase. Listed conditions are covered after 24 months and new illnesses after 30 days. Room cover is a single private A/C room, and anyone who joins at 61 or older pays 10% of every claim. Reimbursement claims must be filed within 15 days of discharge, which is shorter than most policies.",
    facts: [
      {
        label: "Initial waiting period",
        value: "30 days for illness. Accidents are covered from day 1. Waived if you have had continuous cover for more than 12 months.",
        ref: "Excl03",
      },
      {
        label: "Pre-existing diseases",
        value: "36 months of continuous coverage. With the optional PED buy-back, 12 months.",
        ref: "Excl01, Optional Cover 25",
      },
      {
        label: "Specified diseases and procedures",
        value: "24 months of continuous coverage, except for accidents.",
        ref: "Excl02",
      },
      {
        label: "Room",
        value: "Single private A/C room: the most economical single room in that hospital, not a deluxe room or suite.",
        ref: "II.1, Definitions",
      },
      {
        label: "Higher room than eligible",
        value: "Expenses that vary with the room are paid in proportion. That covers nursing, OT and doctors' fees, but not medicines, consumables, implants, diagnostics or ICU charges.",
        ref: "II.1 note, Definitions",
      },
      {
        label: "Co-payment",
        value: "10% of every claim for anyone aged 61 or older at entry. It doesn't apply to people who joined before 61 and renew without a break.",
        ref: "Conditions, I. Co-payment",
      },
      {
        label: "Claim notification",
        value: "Within 24 hours of an emergency admission. At least 48 hours before a planned one.",
        ref: "Claims procedure, D",
      },
      {
        label: "Reimbursement documents",
        value: "Within 15 days of discharge. Post-hospitalisation bills within 15 days after the 90-day post-hospitalisation period ends.",
        ref: "Claims procedure, C",
      },
      {
        label: "Restoration and bonus",
        value: "Sum insured restored 100% once a year after it runs out. Cumulative bonus of 50% a claim-free year (₹5 lakh cover) or 100% (₹7.5 lakh and above), up to 100%.",
        ref: "II.12, II.13",
      },
      {
        label: "Moratorium",
        value: "After 60 continuous months of cover, the policy can't be contested for non-disclosure except for established fraud.",
        ref: "Moratorium Period",
      },
    ],
    watchOuts: [
      "The 15-day window to file a reimbursement claim is half of what most insurers give. Start collecting documents at discharge.",
      "The PED buy-back can only be bought at your first purchase of Star Comprehensive. It isn't available at renewal or on a policy ported from another insurer, and it needs a medical screening.",
      "The 10% co-payment depends on your age when you join, not your age today. Joining at 60 and renewing without a break avoids it.",
      "Notifying the insurer on time is a condition of the claim, though the wording says Star will consider relaxing the time limit when there's a genuine reason for the delay.",
      "Increasing the sum insured restarts the PED and 24-month waits for the extra amount.",
    ],
    faqs: [
      {
        q: "What is the pre-existing disease waiting period in Star Comprehensive?",
        a: "36 months of continuous coverage under the V.24 wording, or 12 months if the optional PED buy-back was bought at the first purchase.",
      },
      {
        q: "Does Star Comprehensive have a room rent limit?",
        a: "It covers a single private A/C room. If you take a costlier room, expenses that vary with the room are paid in proportion; medicines, implants, diagnostics and ICU charges are not cut.",
      },
      {
        q: "Is there a co-payment in Star Comprehensive?",
        a: "Yes, 10% of every claim for people who join at 61 or older. It doesn't apply if you joined before 61 and kept renewing without a break.",
      },
      {
        q: "How long do I have to file a reimbursement claim with Star Health?",
        a: "15 days from the date of discharge for hospitalisation and pre-hospitalisation bills.",
      },
    ],
    wording: {
      label: "Star Comprehensive Insurance Policy wording V.24 (UIN SHAHLIP26044V092526), from Star Health's product page",
      url: "https://www.starhealth.in/v2/health-insurance/comprehensive-health-insurance/",
    },
  },
  {
    slug: "care-supreme",
    insurer: "Care Health",
    name: "Care Supreme",
    uin: "CHIHLIP27061V032627",
    title: "Care Supreme: waiting periods, room rent and the hidden co-payments",
    metaTitle: "Care Supreme Waiting Period, Room Rent & Co-payment Explained",
    description:
      "What Care Health's Care Supreme policy wording says about the PED waiting period, room rent, the discount options that add a 10% or 20% co-payment, and claim deadlines, with clause numbers.",
    targetQuery: "care supreme waiting period",
    updated: "2026-12-06",
    shortAnswer:
      "Under the Care Supreme wording, pre-existing diseases are covered after 36 months and 24 named ailments after 24 months. Room and ICU have no limit by default. The catch is in the optional discounts: Smart Select adds a 20% co-payment outside Care's listed hospitals, and True Connect adds 10% if you're admitted without first consulting Care's doctor network. Both are on your schedule if you took them.",
    facts: [
      {
        label: "Initial waiting period",
        value: "30 days for illness. Accidents are covered from day 1.",
        ref: "4.1 (a)(iii), Excl03",
      },
      {
        label: "Pre-existing diseases",
        value: "36 months of continuous coverage, unless PED Wait Period Modification was bought, in which case the schedule shows the shorter period.",
        ref: "4.1 (a)(i), 3.2.3",
      },
      {
        label: "Named ailments",
        value: "24 months of continuous coverage, except for accidents.",
        ref: "4.1 (a)(ii), Excl02",
      },
      {
        label: "Room rent",
        value: "No limit on room or ICU charges by default. If you opted for Room Rent Modification, you're limited to a single private AC room or a twin-sharing room, as your schedule shows.",
        ref: "3.1.1 (ix), 3.2.2",
      },
      {
        label: "Smart Select (optional discount)",
        value: "20% co-payment on every claim at hospitals outside Care's Annexure III list, on top of any other co-payment.",
        ref: "3.2.1",
      },
      {
        label: "True Connect (optional discount)",
        value: "10% co-payment on every non-emergency claim where you didn't first consult Care's empanelled doctors.",
        ref: "3.2.19",
      },
      {
        label: "Claim notification",
        value: "Within 48 hours of an emergency admission or before discharge. At least 48 hours before a planned admission.",
        ref: "Claims procedure (iv), (v)",
      },
      {
        label: "Reimbursement documents",
        value: "Within 30 days of discharge.",
        ref: "Claims procedure (ii)",
      },
      {
        label: "Moratorium",
        value: "After five continuous years of cover, the policy can't be contested for non-disclosure except for established fraud.",
        ref: "5.12",
      },
    ],
    watchOuts: [
      "Smart Select and True Connect lower your premium by adding co-payments. If either is on your schedule, check Care's hospital list before a planned admission.",
      "With True Connect, an emergency admission is exempt, but a planned surgery without a prior consultation through Care's doctor network costs you 10% of the claim.",
      "The Smart Select co-payment stacks: 20% applies in addition to any other co-payment on your policy.",
      "Room Rent Modification turns the default 'no limit' into a room category. Staying in a costlier room then cuts associated expenses in proportion.",
      "Increasing the sum insured restarts the PED and 24-month waits for the extra amount.",
    ],
    faqs: [
      {
        q: "What is the pre-existing disease waiting period in Care Supreme?",
        a: "36 months of continuous coverage, unless the PED Wait Period Modification option was bought, in which case the shorter period on your schedule applies.",
      },
      {
        q: "Does Care Supreme have a room rent limit?",
        a: "Not by default: room and ICU charges have no limit. Only the optional Room Rent Modification limits you to a single private AC or twin-sharing room.",
      },
      {
        q: "Does Care Supreme have a co-payment?",
        a: "Not in the base cover. The optional Smart Select discount adds 20% outside listed hospitals, and the optional True Connect discount adds 10% when you skip the doctor-network consultation for a non-emergency admission.",
      },
      {
        q: "How soon must I inform Care Health about a hospitalisation?",
        a: "Within 48 hours of an emergency admission or before discharge, and at least 48 hours before a planned admission.",
      },
    ],
    wording: {
      label: "Care Supreme policy terms and conditions (UIN CHIHLIP27061V032627), from Care Health's product page",
      url: "https://www.careinsurance.com/product/care-supreme",
    },
  },
  {
    slug: "tata-aig-medicare-premier",
    insurer: "Tata AIG",
    name: "MediCare Premier",
    uin: "TATHLIP26052V052526",
    title: "Tata AIG MediCare Premier: waiting periods, restore and the clauses to check",
    metaTitle: "Tata AIG MediCare Premier Waiting Period, Restore & Claim Rules",
    description:
      "What Tata AIG MediCare Premier's policy wording says about its 24-month pre-existing disease wait, restore benefit, cumulative bonus and claim deadlines, with clause numbers.",
    targetQuery: "tata aig medicare premier waiting period",
    updated: "2026-12-06",
    shortAnswer:
      "Tata AIG MediCare Premier has a shorter pre-existing disease wait than most: 24 months of continuous cover, the same as its specified-disease list. New illnesses are covered after 30 days. The base sum insured is restored once a year, but not for the first claim of the year. You must tell Tata AIG at least 48 hours before a planned admission and within 24 hours of an emergency one.",
    facts: [
      {
        label: "Initial waiting period",
        value: "30 days for illness. Accidents are covered from day 1. Waived if you have had continuous cover for more than 12 months.",
        ref: "Excl03",
      },
      {
        label: "Pre-existing diseases",
        value: "24 months of continuous coverage.",
        ref: "Excl01",
      },
      {
        label: "Specified diseases and procedures",
        value: "24 months of continuous coverage, except for accidents.",
        ref: "Excl02",
      },
      {
        label: "Pre- and post-hospitalisation",
        value: "60 days before admission. After discharge: 90 days for sums insured up to ₹50 lakh, 200 days from ₹75 lakh.",
        ref: "B2, B3",
      },
      {
        label: "Restore",
        value: "Base sum insured restored once a policy year when cover runs out. It never triggers for the first claim of the year, and a related illness qualifies only after 45 days from the earlier discharge.",
        ref: "B7",
      },
      {
        label: "Cumulative bonus",
        value: "50% of base sum insured per claim-free year, up to 100%. After a year with a claim, it drops by 50% of the sum insured.",
        ref: "B30",
      },
      {
        label: "Claim notification",
        value: "At least 48 hours before a planned admission. Within 24 hours of an emergency admission.",
        ref: "Claims procedure, 1",
      },
      {
        label: "Moratorium",
        value: "After five continuous years of cover, the policy can't be contested for non-disclosure except for established fraud.",
        ref: "12",
      },
    ],
    watchOuts: [
      "Restore doesn't help with a single big claim: it never triggers on the first claim of a policy year. A ₹10 lakh policy facing one ₹15 lakh bill still pays ₹10 lakh plus any bonus.",
      "For the same illness, restore needs a 45-day gap from the earlier discharge.",
      "Premiums are set by zone (Zone A includes Mumbai and Delhi NCR) based on your address, and the highest zone among insured family members applies.",
      "Increasing the sum insured restarts the PED and 24-month waits for the extra amount.",
      "PED cover after 24 months still depends on the condition being declared on your proposal form and accepted.",
    ],
    faqs: [
      {
        q: "What is the pre-existing disease waiting period in Tata AIG MediCare Premier?",
        a: "24 months of continuous coverage under the wording for UIN TATHLIP26052V052526, shorter than the 36 months most policies use.",
      },
      {
        q: "How does the restore benefit work in MediCare Premier?",
        a: "Once a policy year, the base sum insured is restored when the sum insured and bonus run out. It doesn't apply to the first claim of the year, and for a related illness only after 45 days from the earlier discharge.",
      },
      {
        q: "How soon must I inform Tata AIG about a hospitalisation?",
        a: "At least 48 hours before a planned admission and within 24 hours of an emergency admission.",
      },
    ],
    wording: {
      label: "Tata AIG MediCare Premier policy wordings (UIN TATHLIP26052V052526)",
      url: "https://www.tataaig.com/s3/tata_aig_medicare_premier_policy_wordings_781aa2fd94.pdf",
    },
  },
];

export function getPolicy(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
