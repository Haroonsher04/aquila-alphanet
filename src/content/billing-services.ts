/** Specialty billing service pages under /services/<slug> (outsourced billing by the RCM team). */
export type BillingService = {
  slug: string;
  name: string;
  /** Google title (without the brand suffix). */
  seoTitle: string;
  description: string;
  intro: string;
  handles: string[];
  whoFor: string[];
  faqs: { q: string; a: string }[];
};

export const BILLING_SERVICES: BillingService[] = [
  {
    slug: "aba-therapy-billing",
    name: "ABA Therapy Billing",
    seoTitle: "ABA Therapy Billing Services & ABA Billing Company",
    description:
      "Outsourced ABA therapy billing: authorizations, 97151–97158 units, BCBA and RBT rendering rules, claims, denials and A/R follow-up. From 1.99% of collections.",
    intro:
      "ABA billing runs on authorizations, 15-minute units and several provider levels. Our billing team tracks every authorization, bills each session under the right code and rendering provider, and follows up until the claim is paid.",
    handles: [
      "Adaptive behavior assessment and treatment codes (CPT 97151–97158, 0362T, 0373T) billed in 15-minute units",
      "Authorization tracking by client, code, units and date range, with alerts before units run out",
      "Rendering provider rules for BCBA, BCaBA and RBT services, matched to each payer",
      "Medicaid, managed Medicaid and commercial plans",
      "Session data checked against authorizations before claims go out",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["ABA therapy clinics", "In-home ABA providers", "Multi-location autism centers"],
    faqs: [
      {
        q: "What does your ABA billing service include?",
        a: "Eligibility and benefits checks, authorization tracking, claim creation and submission, payment posting, denial management, appeals, A/R follow-up and monthly reporting.",
      },
      {
        q: "How much does outsourced ABA billing cost?",
        a: "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000.",
      },
      {
        q: "Can you also handle credentialing for our BCBAs and RBTs?",
        a: "Yes. Our team handles provider credentialing and payer enrollment along with billing.",
      },
    ],
  },
  {
    slug: "dme-billing",
    name: "DME Billing",
    seoTitle: "DME Billing Services & DME Billing Company",
    description:
      "Outsourced DME billing: HCPCS codes and modifiers, written orders and prior authorization, rental and purchase claims, denials and A/R. From 1.99% of collections.",
    intro:
      "Durable medical equipment claims depend on the right HCPCS code, modifiers and supporting documents. Our billing team checks orders and documentation before billing and keeps recurring rental claims going out on time.",
    handles: [
      "HCPCS Level II coding with the correct modifiers (such as NU, RR, KX)",
      "Written order, proof of delivery and medical-necessity documentation checks",
      "Prior authorization where the payer requires it",
      "Rental, capped rental and purchase billing, with recurring monthly rental claims",
      "Medicare DME MAC, Medicaid and commercial payer claims",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["DME suppliers", "Medical supply companies", "Orthotics and mobility providers"],
    faqs: [
      {
        q: "What does your DME billing service include?",
        a: "Documentation checks, coding, prior authorization, claim submission, recurring rental billing, payment posting, denial management and A/R follow-up.",
      },
      {
        q: "How much does outsourced DME billing cost?",
        a: "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000.",
      },
      {
        q: "Do you handle both rentals and purchases?",
        a: "Yes. We bill rentals, capped rentals and purchases, and keep recurring rental claims on schedule.",
      },
    ],
  },
  {
    slug: "chiropractic-billing",
    name: "Chiropractic Billing",
    seoTitle: "Chiropractic Billing Services & Chiropractic Billing Company",
    description:
      "Outsourced chiropractic billing: CMT codes 98940–98942, AT and GA modifiers, timed therapy units, personal injury claims, denials and A/R. From 1.99% of collections.",
    intro:
      "Chiropractic claims are often denied for missing modifiers or documentation of active treatment. Our billing team codes each visit correctly, applies the right modifiers and follows up on every unpaid claim.",
    handles: [
      "Chiropractic manipulative treatment codes (CPT 98940–98942) by number of spinal regions",
      "Medicare AT, GA and GZ modifiers for active versus maintenance care",
      "Exams with modifier 25 and timed therapy codes (such as 97110, 97112, 97140) under the 8-minute rule",
      "Commercial, Medicare, personal injury and workers' compensation claims",
      "Visit-limit and benefit tracking per patient",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Solo chiropractors", "Chiropractic groups", "Multi-discipline clinics with chiropractic care"],
    faqs: [
      {
        q: "What does your chiropractic billing service include?",
        a: "Eligibility and benefits checks, coding, claim submission, payment posting, denial management, A/R follow-up and patient statements.",
      },
      {
        q: "How much does outsourced chiropractic billing cost?",
        a: "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000.",
      },
      {
        q: "Do you bill Medicare for chiropractic care?",
        a: "Yes. We apply the AT, GA and GZ modifiers correctly and check that documentation supports active treatment.",
      },
    ],
  },
  {
    slug: "home-health-hospice-billing",
    name: "Home Health & Hospice Billing",
    seoTitle: "Home Health & Hospice Billing Services",
    description:
      "Outsourced home health and hospice billing: NOA and NOE filing, PDGM periods, hospice levels of care, UB-04/837I claims, denials and A/R. From 1.99% of collections.",
    intro:
      "Home health and hospice billing has strict filing deadlines and Medicare rules. Our billing team files notices on time, bills every period and level of care correctly, and follows up until claims are paid.",
    handles: [
      "Home health Notice of Admission (NOA) and hospice Notice of Election (NOE) filed within 5 calendar days",
      "Home health 30-day PDGM periods and final claims",
      "Hospice levels of care (revenue codes 0651, 0652, 0655, 0656), benefit periods and recertifications",
      "Institutional claims (UB-04 / 837I) to Medicare, Medicaid and commercial payers",
      "Eligibility checks for existing home health or hospice episodes",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Home health agencies", "Hospice providers", "Home care organizations"],
    faqs: [
      {
        q: "What does your home health and hospice billing service include?",
        a: "Eligibility checks, NOA and NOE filing, claim creation and submission, payment posting, denial management and A/R follow-up.",
      },
      {
        q: "How much does outsourced home health billing cost?",
        a: "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000.",
      },
      {
        q: "Do you bill both home health and hospice?",
        a: "Yes. We handle home health agencies and hospice providers, including Medicare filing deadlines for each.",
      },
    ],
  },
];

export const billingServiceHref = (b: BillingService) => `/services/${b.slug}`;
export const billingServiceBySlug = (slug: string) => BILLING_SERVICES.find((b) => b.slug === slug);
