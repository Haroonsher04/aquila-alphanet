import { lowerName } from "@/lib/text";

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


const COST =
  "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000.";
const std = (name: string, specific: { q: string; a: string }[]) => [
  {
    q: `What does your ${lowerName(name)} service include?`,
    a: "Eligibility and benefits checks, coding, claim scrubbing and submission, payment posting, denial management, appeals, A/R follow-up and monthly reporting.",
  },
  { q: `How much does outsourced ${lowerName(name)} cost?`, a: COST },
  ...specific,
];

BILLING_SERVICES.push(
  {
    slug: "mental-health-billing",
    name: "Mental Health Billing",
    seoTitle: "Mental Health Billing Services for Therapists",
    description:
      "Outsourced mental and behavioral health billing for therapists, counselors and group practices: psychotherapy codes, authorizations, telehealth, denials and A/R.",
    intro:
      "Mental health billing runs on time-based sessions, authorizations and payer rules that differ by license type. Our billing team bills every session correctly and follows up until it is paid, so clinicians can focus on clients.",
    handles: [
      "Psychotherapy codes matched to session length (CPT 90832, 90834, 90837) and diagnostic evaluations (90791)",
      "Group and family therapy (CPT 90853, 90846, 90847)",
      "Telehealth place of service (02, 10) and modifiers by payer",
      "Authorization and session-limit tracking for each client",
      "Behavioral health carve-out plans billed to the right payer",
      "Billing for LCSW, LPC, LMFT, psychologist and other license types",
    ],
    whoFor: ["Therapists and counselors", "Mental health group practices", "Psychologists", "Behavioral health clinics"],
    faqs: std("Mental Health Billing", [
      {
        q: "Do you work with solo therapists?",
        a: "Yes. We work with solo therapists and counselors as well as group practices and clinics.",
      },
      {
        q: "Can you handle credentialing with insurance panels?",
        a: "Yes. Our team handles provider credentialing and payer enrollment along with billing.",
      },
    ]),
  },
  {
    slug: "psychiatry-billing",
    name: "Psychiatry Billing",
    seoTitle: "Psychiatry Billing Services & Psychiatric Billing",
    description:
      "Outsourced psychiatry billing: E/M with psychotherapy add-on codes, psychiatric evaluations, telepsychiatry, collaborative care, denials and A/R follow-up.",
    intro:
      "Psychiatric visits often combine medication management with psychotherapy, which means E/M codes, add-on codes and strict documentation rules. Our billing team codes each visit correctly and follows up on every claim.",
    handles: [
      "E/M visits (CPT 99202–99215) with psychotherapy add-on codes (90833, 90836, 90838)",
      "Psychiatric diagnostic evaluations with and without medical services (90791, 90792)",
      "Interactive complexity (90785) where documentation supports it",
      "Telepsychiatry place of service and modifiers by payer",
      "Collaborative care management (99492–99494)",
      "Prior authorization, denial management and A/R follow-up",
    ],
    whoFor: ["Psychiatrists", "Psychiatric nurse practitioners", "Psychiatry group practices"],
    faqs: std("Psychiatry Billing", [
      {
        q: "Do you bill telepsychiatry visits?",
        a: "Yes. We apply the correct place of service and modifiers for each payer's telehealth rules.",
      },
    ]),
  },
  {
    slug: "dental-billing",
    name: "Dental Billing",
    seoTitle: "Dental Billing Services & Dental Billing Company",
    description:
      "Outsourced dental billing: insurance verification, CDT coding, pre-authorizations, claim attachments, medical billing for dental procedures, denials and A/R.",
    intro:
      "Dental billing needs clean CDT coding, complete attachments and close follow-up with dental plans. Our billing team verifies benefits before the visit and works every claim until it is paid.",
    handles: [
      "Insurance verification and benefits breakdowns before appointments",
      "CDT coding and ADA claim submission",
      "Pre-authorizations and predeterminations",
      "Claim attachments: X-rays, periodontal charts and narratives",
      "Medical insurance billing for dental procedures, such as oral surgery and sleep apnea appliances",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["General dentists", "Dental group practices", "Oral surgeons and specialists"],
    faqs: std("Dental Billing", [
      {
        q: "Do you bill medical insurance for dental procedures?",
        a: "Yes. We cross-code eligible dental procedures to medical codes and bill the patient's medical plan where it applies.",
      },
    ]),
  },
  {
    slug: "physical-occupational-therapy-billing",
    name: "Physical & Occupational Therapy Billing",
    seoTitle: "Physical Therapy & OT Billing Services",
    description:
      "Outsourced physical and occupational therapy billing: evaluation and timed codes, 8-minute rule, GP/GO and KX modifiers, plans of care, denials and A/R.",
    intro:
      "Therapy claims depend on timed units, therapy modifiers and plan-of-care rules. Our billing team checks each visit against these rules before billing and follows up on every denial.",
    handles: [
      "PT and OT evaluation codes (CPT 97161–97163, 97165–97167)",
      "Timed treatment codes billed under the 8-minute rule",
      "GP and GO therapy modifiers, and CQ/CO for assistant services",
      "KX modifier at the Medicare therapy threshold",
      "Plan-of-care certification and progress report tracking",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Physical therapy clinics", "Occupational therapy practices", "Rehab and multi-discipline clinics"],
    faqs: std("Physical & Occupational Therapy Billing", [
      {
        q: "Do you track Medicare therapy thresholds?",
        a: "Yes. We track each patient's therapy totals and apply the KX modifier when documentation supports medical necessity.",
      },
    ]),
  },
  {
    slug: "urgent-care-billing",
    name: "Urgent Care Billing",
    seoTitle: "Urgent Care Billing Services",
    description:
      "Outsourced urgent care billing: real-time eligibility, E/M and procedure coding, POS 20, workers' compensation and self-pay, denials and A/R follow-up.",
    intro:
      "Urgent care sees high daily volume and many payer types. Our billing team keeps claims moving quickly, with eligibility confirmed up front and every visit coded correctly.",
    handles: [
      "Real-time insurance eligibility checks at check-in",
      "E/M coding with procedures such as laceration repair and splinting, using modifier 25 correctly",
      "Urgent-care codes (such as S9083 and S9088) where payers accept them, and place of service 20",
      "Workers' compensation, occupational medicine and self-pay billing",
      "In-house lab and X-ray billing",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Urgent care centers", "Walk-in clinics", "Occupational medicine clinics"],
    faqs: std("Urgent Care Billing", [
      {
        q: "Do you handle workers' compensation claims?",
        a: "Yes. We bill workers' compensation and occupational medicine visits alongside commercial and government plans.",
      },
    ]),
  },
  {
    slug: "wound-care-billing",
    name: "Wound Care Billing",
    seoTitle: "Wound Care Billing Services",
    description:
      "Outsourced wound care billing: debridement by depth and area, skin substitutes with HCPCS units, Medicare LCD checks, frequency limits, denials and A/R.",
    intro:
      "Wound care claims are reviewed closely, especially debridements and skin substitutes. Our billing team checks documentation against payer rules before billing and follows up on every claim.",
    handles: [
      "Debridement coding by depth and surface area (CPT 11042–11047, 97597–97598)",
      "Skin substitute application (CPT 15271–15278) with the correct product HCPCS code and units",
      "Documentation checks against Medicare LCD requirements",
      "Frequency and medical-necessity checks on repeat procedures",
      "Billing for office, hospital outpatient, nursing facility and home visits",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Wound care clinics", "Mobile wound care providers", "Podiatry and surgical practices with wound services"],
    faqs: std("Wound Care Billing", [
      {
        q: "Do you bill skin substitutes?",
        a: "Yes. We bill the application code together with the product HCPCS code, units and wastage as the payer requires.",
      },
    ]),
  },
  {
    slug: "primary-care-billing",
    name: "Primary Care Billing",
    seoTitle: "Family & Internal Medicine Billing Services",
    description:
      "Outsourced primary care billing for family and internal medicine: E/M and preventive visits, annual wellness visits, CCM and TCM, vaccines, denials and A/R.",
    intro:
      "Family and internal medicine practices bill a wide mix of visits and care management services. Our billing team captures every billable service and keeps claims moving with every payer.",
    handles: [
      "E/M visits (CPT 99202–99215) and preventive visits (99381–99397)",
      "Medicare annual wellness visits (G0438, G0439)",
      "Chronic care management (99490) and transitional care management (99495, 99496)",
      "Vaccine and administration codes",
      "Modifier 25 for problem visits on the same day as preventive care",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Family medicine practices", "Internal medicine practices", "Primary care groups"],
    faqs: std("Primary Care Billing", [
      {
        q: "Do you bill chronic care management?",
        a: "Yes. We bill CCM and TCM services when time and documentation requirements are met.",
      },
    ]),
  },
  {
    slug: "podiatry-billing",
    name: "Podiatry Billing",
    seoTitle: "Podiatry Billing Services",
    description:
      "Outsourced podiatry billing: routine foot care with Q modifiers, nail and callus debridement, diabetic shoes, surgery global periods, denials and A/R.",
    intro:
      "Podiatry billing has its own Medicare rules for routine foot care and diabetic supplies. Our billing team applies them on every claim and follows up until it is paid.",
    handles: [
      "Routine foot care with class-finding modifiers (Q7, Q8, Q9)",
      "Nail debridement (CPT 11720, 11721) and callus paring (11055–11057)",
      "Diabetic shoes and inserts (such as A5500) with required documentation",
      "E/M visits with modifier 25 and surgery global periods",
      "Orthotics and DME billing",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Podiatrists", "Foot and ankle practices", "Podiatry groups"],
    faqs: std("Podiatry Billing", [
      {
        q: "Do you bill routine foot care to Medicare?",
        a: "Yes. We apply the class-finding modifiers and check documentation before billing.",
      },
    ]),
  },
  {
    slug: "neurology-billing",
    name: "Neurology Billing",
    seoTitle: "Neurology Billing Services",
    description:
      "Outsourced neurology billing: EEG and long-term monitoring, EMG and nerve conduction studies, Botox chemodenervation, prior authorization, denials and A/R.",
    intro:
      "Neurology billing covers office visits plus diagnostic tests and injections, each with its own coding rules. Our billing team codes every service correctly and handles prior authorizations.",
    handles: [
      "EEG and long-term EEG monitoring codes",
      "EMG and nerve conduction studies (CPT 95885–95887, 95907–95913)",
      "Chemodenervation (such as 64615) billed with drug units (J0585)",
      "Prior authorization for tests and injections",
      "E/M visits with procedures on the same day",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Neurologists", "Neurology group practices", "EEG and EMG labs"],
    faqs: std("Neurology Billing", [
      {
        q: "Do you handle prior authorization for Botox?",
        a: "Yes. We request and track prior authorizations and bill the procedure with the correct drug units.",
      },
    ]),
  },
  {
    slug: "pain-management-billing",
    name: "Pain Management Billing",
    seoTitle: "Pain Management Billing Services",
    description:
      "Outsourced pain management billing: epidurals, facet injections, radiofrequency ablation, fluoroscopy, drug J-codes, prior authorization, denials and A/R.",
    intro:
      "Pain management procedures need prior authorization, LCD-compliant documentation and correct modifiers. Our billing team checks each procedure before billing and follows up on every claim.",
    handles: [
      "Epidural injections (such as CPT 62321, 62323) and facet joint injections (64490–64495)",
      "Radiofrequency ablation (64633–64636)",
      "Trigger point injections (20552, 20553) and drug J-codes",
      "Bilateral, multiple-procedure and laterality modifiers",
      "Prior authorization and Medicare LCD documentation checks",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Interventional pain physicians", "Pain management clinics", "ASCs performing pain procedures"],
    faqs: std("Pain Management Billing", [
      {
        q: "Do you handle prior authorizations for injections?",
        a: "Yes. We request and track prior authorizations before procedures are scheduled.",
      },
    ]),
  },
  {
    slug: "dermatology-billing",
    name: "Dermatology Billing",
    seoTitle: "Dermatology Billing Services",
    description:
      "Outsourced dermatology billing: biopsies, excisions by size, destructions, Mohs surgery, modifiers 25 and 59, cosmetic versus medical, denials and A/R.",
    intro:
      "Dermatology visits often include several procedures, each coded by size, location and method. Our billing team codes them correctly and separates cosmetic from covered services.",
    handles: [
      "Biopsies (CPT 11102–11107) and destructions (17000–17004, 17110)",
      "Benign and malignant excisions coded by size",
      "Mohs micrographic surgery (17311–17315)",
      "Modifiers 25, 59 and XE/XS/XP/XU for same-day services",
      "Cosmetic versus medically necessary services, with patient billing for non-covered care",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Dermatologists", "Dermatology group practices", "Mohs surgeons"],
    faqs: std("Dermatology Billing", [
      {
        q: "Do you bill Mohs surgery?",
        a: "Yes. We bill Mohs stages and add-on codes with the related repairs.",
      },
    ]),
  },
);

BILLING_SERVICES.push(
  {
    slug: "asc-anesthesia-billing",
    name: "ASC & Anesthesia Billing",
    seoTitle: "ASC & Anesthesia Billing Services",
    description:
      "Outsourced ASC and anesthesia billing: anesthesia base and time units, ASA codes and modifiers, ASC facility claims, implants, denials and A/R follow-up.",
    intro:
      "Surgery centers and anesthesia groups bill under different rules: facility fees and implants on one side, anesthesia time and modifiers on the other. Our billing team handles both and follows up on every claim.",
    handles: [
      "Anesthesia base units, time units and modifying units with ASA codes (00100–01999)",
      "Anesthesia modifiers (AA, QK, QX, QY, QZ) and physical status modifiers (P1–P6)",
      "ASC facility claims with multiple-procedure and discontinued-procedure rules",
      "Implants and supplies billed separately where payers allow",
      "Prior authorization for scheduled procedures",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Ambulatory surgery centers", "Anesthesia groups and CRNAs", "Surgical practices"],
    faqs: std("ASC & Anesthesia Billing", [
      {
        q: "Do you bill both facility and anesthesia claims?",
        a: "Yes. We bill ASC facility claims and anesthesia professional claims, each under its own payer rules.",
      },
    ]),
  },
  {
    slug: "ambulance-ems-billing",
    name: "Ambulance & EMS Billing",
    seoTitle: "Ambulance & EMS Billing Services",
    description:
      "Outsourced ambulance and EMS billing: level-of-service and mileage codes, origin and destination modifiers, PCS forms, facility and patient billing, A/R.",
    intro:
      "Every transport is billed by level of service and mileage, and payers deny trips without clear medical necessity. Our billing team checks each run before billing and follows up until it is paid.",
    handles: [
      "Level-of-service codes (HCPCS A0426–A0429) and loaded mileage (A0425)",
      "Origin and destination modifiers on every trip",
      "Physician certification statements for non-emergency transports",
      "Medical-necessity review of run reports before billing",
      "Medicare, Medicaid, commercial, facility and patient billing",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Private ambulance services", "Municipal and fire-based EMS", "Non-emergency medical transport providers"],
    faqs: std("Ambulance & EMS Billing", [
      {
        q: "Do you bill facilities for contracted transports?",
        a: "Yes. We bill facility accounts for contracted trips alongside insurance and patient billing.",
      },
    ]),
  },
  {
    slug: "cardiology-billing",
    name: "Cardiology Billing",
    seoTitle: "Cardiology Billing Services",
    description:
      "Outsourced cardiology billing: echo, stress tests, Holter, cath procedures, device monitoring, modifiers 26 and TC, prior authorization, denials and A/R.",
    intro:
      "Cardiology billing covers office visits, diagnostic tests, procedures and device monitoring, often split into professional and technical parts. Our billing team codes each service correctly and handles prior authorizations.",
    handles: [
      "Echocardiography (such as CPT 93306) and stress tests (93015–93018)",
      "Holter and event monitoring",
      "Cardiac catheterization procedures (93451–93461)",
      "Device interrogation and remote monitoring codes",
      "Professional and technical components (modifiers 26 and TC)",
      "Prior authorization, denial management and A/R follow-up",
    ],
    whoFor: ["Cardiologists", "Cardiology group practices", "Cardiac testing centers"],
    faqs: std("Cardiology Billing", [
      {
        q: "Do you handle prior authorization for cardiac imaging?",
        a: "Yes. We request and track prior authorizations before tests and procedures are scheduled.",
      },
    ]),
  },
  {
    slug: "lab-pathology-billing",
    name: "Lab & Pathology Billing",
    seoTitle: "Lab & Pathology Billing Services",
    description:
      "Outsourced lab and pathology billing: CPT coding and panels, CLIA and QW modifier, medical-necessity checks and ABNs, client billing, denials and A/R.",
    intro:
      "Labs bill many tests per order, and each one needs a covered diagnosis and the right code. Our billing team checks orders before billing and follows up on every unpaid test.",
    handles: [
      "Lab and pathology CPT coding, including panels and unbundling rules",
      "CLIA number and QW modifier for waived tests",
      "Medical-necessity checks against NCDs and LCDs, with ABN handling",
      "Professional and technical components (modifiers 26 and TC)",
      "Insurance, client and patient billing",
      "Denial management, appeals and A/R follow-up",
    ],
    whoFor: ["Clinical laboratories", "Pathology groups", "Physician office labs"],
    faqs: std("Lab & Pathology Billing", [
      {
        q: "Do you handle client billing for referring practices?",
        a: "Yes. We bill client accounts alongside insurance and patient billing.",
      },
    ]),
  },
);

export const billingServiceHref = (b: BillingService) => `/services/${b.slug}`;
export const billingServiceBySlug = (slug: string) => BILLING_SERVICES.find((b) => b.slug === slug);
