/** Specialties shown on /specialties: how Aquila EHR/PM supports each one on the clinical (EHR) and billing side. */
export type Specialty = {
  id: string;
  name: string;
  intro: string;
  ehr: string[];
  billing: string[];
  /** Slug of the matching billing service page under /services/. */
  billingSlug?: string;
}

export const SPECIALTIES: Specialty[] = [
  {
    id: "wound-care",
    billingSlug: "wound-care-billing",
    name: "Wound Care",
    intro:
      "Wound care depends on precise, visit-by-visit documentation. Payers expect to see measurable progress before they pay for debridements and skin substitutes.",
    ehr: [
      "Wound assessment templates for location, length × width × depth, tunneling, undermining, tissue type and exudate",
      "Serial wound photos and healing-progress tracking across visits",
      "Debridement and graft procedure notes with depth and area documented",
      "Tracking of cellular and tissue-based products (CTPs) and skin substitutes, including product, lot and size",
    ],
    billing: [
      "Accurate coding of debridement (CPT 11042–11047, 97597–97598) by depth and surface area",
      "Skin substitute application (CPT 15271–15278) billed together with the correct product HCPCS code and units",
      "Documentation checks against Medicare LCD requirements before the claim is sent",
      "Frequency and medical-necessity checks to prevent denials on repeat procedures",
    ],
  },
  {
    id: "behavioral-health",
    billingSlug: "mental-health-billing",
    name: "Behavioral Health",
    intro:
      "Behavioral health runs on time-based sessions, treatment plans and authorizations, with extra care for the privacy of sensitive records.",
    ehr: [
      "Intake assessments, diagnostic evaluations and standardized screenings such as PHQ-9 and GAD-7",
      "Treatment plans with goals and objectives that link to every progress note",
      "Progress note formats such as SOAP and DAP, plus group therapy documentation",
      "Telehealth sessions and role-based access controls for sensitive records",
    ],
    billing: [
      "Time-based psychotherapy codes (CPT 90832, 90834, 90837) and diagnostic evaluation (90791) matched to session length",
      "Authorization and session-limit tracking for each payer",
      "Correct telehealth place-of-service and modifiers",
      "Handling of behavioral health carve-out plans that are billed to a separate payer",
    ],
  },
  {
    id: "urgent-care",
    billingSlug: "urgent-care-billing",
    name: "Urgent Care",
    intro: "Urgent care needs speed: walk-in patients, short visits and high daily volume, with eligibility confirmed before the patient is seen.",
    ehr: [
      "Fast walk-in registration and front-desk check-in",
      "Quick templates for common complaints such as respiratory infections, injuries and minor procedures",
      "In-house lab and X-ray orders and results",
      "Occupational medicine and workers' compensation visit documentation",
    ],
    billing: [
      "Real-time insurance eligibility checks at check-in",
      "Accurate E/M coding plus urgent-care specific codes (such as S9083/S9088) where payers accept them",
      "Correct urgent care place of service (POS 20)",
      "Self-pay, workers' compensation and occupational health billing alongside commercial and government plans",
    ],
  },
  {
    id: "family-medicine",
    billingSlug: "primary-care-billing",
    name: "Family Medicine",
    intro: "Family medicine covers every age, from newborn visits to geriatric care, with a strong focus on prevention and long-term relationships.",
    ehr: [
      "Templates for all ages, including well-child, adult and geriatric visits",
      "Preventive care and screening reminders",
      "Immunization records and vaccine administration",
      "Chronic condition follow-up and a patient portal for messages, refills and results",
    ],
    billing: [
      "Preventive visit codes by age (CPT 99381–99397) and Medicare Annual Wellness Visits (G0438/G0439)",
      "Modifier 25 when a problem is treated during a preventive visit",
      "Vaccine product and administration coding",
      "Chronic Care Management (such as CPT 99490) for eligible patients",
    ],
  },
  {
    id: "internal-medicine",
    billingSlug: "primary-care-billing",
    name: "Internal Medicine",
    intro: "Internal medicine manages complex adults with several chronic conditions, which means careful documentation and risk-adjusted coding.",
    ehr: [
      "Problem lists and chronic disease templates for diabetes, hypertension, COPD and more",
      "Lab result trending and care plans",
      "Medication reconciliation and ePrescribing",
      "Remote patient monitoring data inside the chart",
    ],
    billing: [
      "E/M coding by medical decision-making or time",
      "Chronic Care Management, Remote Patient Monitoring (CPT 99453/99454/99457) and Transitional Care Management (99495/99496)",
      "HCC risk-adjustment coding support so diagnoses are documented and captured accurately",
      "Annual Wellness Visits and preventive services",
    ],
  },
  {
    id: "podiatry",
    billingSlug: "podiatry-billing",
    name: "Podiatry",
    intro: "Podiatry billing has its own rules for routine foot care, diabetic patients and orthotics, so documentation has to match them exactly.",
    ehr: [
      "Foot and ankle exam templates, including diabetic foot exams",
      "Nail, corn and callus care documentation",
      "Wound and ulcer tracking for diabetic patients",
      "Imaging, orthotics and DME orders",
    ],
    billing: [
      "Routine foot care rules with class findings and Q modifiers (Q7, Q8, Q9) for Medicare",
      "Nail debridement (CPT 11720/11721) and paring (11055–11057)",
      "Toe and foot location modifiers (TA, T1–T9) on every applicable line",
      "DME and orthotic billing with the correct HCPCS L-codes",
    ],
  },
  {
    id: "psychiatry",
    billingSlug: "psychiatry-billing",
    name: "Psychiatry",
    intro: "Psychiatry combines medical visits with psychotherapy and prescribing of controlled medications, and each part is documented and billed differently.",
    ehr: [
      "Psychiatric evaluations and medication management notes",
      "Rating scales and symptom tracking over time",
      "Electronic Prescribing of Controlled Substances (EPCS) and prescription monitoring checks",
      "Telepsychiatry visits",
    ],
    billing: [
      "Psychiatric evaluation with medical services (CPT 90792)",
      "E/M visits with psychotherapy add-on codes (90833, 90836, 90838) when therapy is provided in the same visit",
      "Prior authorization tracking for medications and services",
      "Telehealth billing rules for each payer",
    ],
  },
  {
    id: "neurology",
    billingSlug: "neurology-billing",
    name: "Neurology",
    intro: "Neurology relies on diagnostic testing and specialized procedures, many of which need prior authorization.",
    ehr: [
      "Detailed neurological exam templates",
      "Headache and seizure tracking",
      "EEG, EMG and nerve conduction study orders and results",
      "Imaging results and referral management",
    ],
    billing: [
      "EEG coding (such as CPT 95816) and nerve conduction studies (95907–95913) with EMG add-ons (95885–95887)",
      "Chemodenervation for chronic migraine (CPT 64615) billed with the drug code and units",
      "Prior authorization for advanced imaging and procedures",
      "Medical-necessity diagnosis matching to reduce denials",
    ],
  },
  {
    id: "pain-management",
    billingSlug: "pain-management-billing",
    name: "Pain Management",
    intro: "Pain management combines interventional procedures with careful oversight of controlled medications, both of which payers review closely.",
    ehr: [
      "Pain scales and functional assessments",
      "Procedure notes for injections and ablations",
      "Opioid agreements, prescription monitoring checks and urine drug screening results",
      "EPCS for controlled substance prescriptions",
    ],
    billing: [
      "Epidural injections (CPT 62321/62323), facet joint injections (64490–64495) and radiofrequency ablation (64633–64636)",
      "Imaging guidance and correct level and side modifiers",
      "Medical necessity and LCD documentation checks, plus prior authorization",
      "Drug testing codes (such as 80305–80307) billed correctly",
    ],
  },
  {
    id: "dermatology",
    billingSlug: "dermatology-billing",
    name: "Dermatology",
    intro: "Dermatology is procedure-heavy, with biopsies, excisions and Mohs surgery, alongside cosmetic services that are billed to the patient.",
    ehr: [
      "Body-map lesion documentation with photos for comparison over time",
      "Biopsy tracking with pathology results returned to the chart",
      "Procedure notes for excisions, destructions and Mohs surgery",
      "Separation of cosmetic and medical services",
    ],
    billing: [
      "Biopsy coding by technique (CPT 11102–11107)",
      "Destruction of premalignant lesions (17000/17003/17004) and excisions coded by size",
      "Mohs surgery (17311–17315) and modifier 25 when a visit and a procedure happen on the same day",
      "Cosmetic procedures handled as self-pay with clear patient estimates",
    ],
  },
  {
    id: "aba-therapy",
    billingSlug: "aba-therapy-billing",
    name: "ABA Therapy",
    intro:
      "ABA therapy runs on recurring sessions, treatment goals and authorizations, with services delivered by BCBAs, BCaBAs and RBTs.",
    ehr: [
      "Intake and assessment templates configured for ABA programs",
      "Treatment plans with goals linked to session notes",
      "Session notes by rendering provider (BCBA, BCaBA, RBT)",
      "Recurring session scheduling and authorization tracking",
    ],
    billing: [
      "Adaptive behavior codes (CPT 97151–97158) billed in 15-minute units",
      "Authorization tracking by client, code, units and date range",
      "Rendering provider rules matched to each payer",
      "Medicaid, managed Medicaid and commercial claims",
    ],
  },
  {
    id: "dme",
    billingSlug: "dme-billing",
    name: "DME",
    intro:
      "Durable medical equipment suppliers depend on complete orders and documentation, and on recurring rental claims going out on time.",
    ehr: [
      "Patient and referring provider records",
      "Document management for written orders, proof of delivery and medical-necessity records",
      "Scheduling for deliveries, fittings and follow-ups",
      "Configurable intake forms for each equipment type",
    ],
    billing: [
      "HCPCS Level II coding with modifiers such as NU, RR and KX",
      "Prior authorization where the payer requires it",
      "Rental, capped rental and purchase billing",
      "Medicare DME MAC, Medicaid and commercial claims",
    ],
  },
  {
    id: "chiropractic",
    billingSlug: "chiropractic-billing",
    name: "Chiropractic",
    intro:
      "Chiropractic care needs clear documentation of spinal regions treated and progress under an active treatment plan.",
    ehr: [
      "SOAP note templates by spinal region",
      "Treatment plans with visit counts and re-exam dates",
      "Progress tracking across visits",
      "Personal injury and workers' compensation case documentation",
    ],
    billing: [
      "Chiropractic manipulative treatment codes (CPT 98940–98942)",
      "Medicare AT, GA and GZ modifiers for active versus maintenance care",
      "Timed therapy codes under the 8-minute rule",
      "Visit-limit and benefit tracking per patient",
    ],
  },
  {
    id: "home-health-hospice",
    billingSlug: "home-health-hospice-billing",
    name: "Home Health & Hospice",
    intro:
      "Home health and hospice care happens in the patient's home, with strict Medicare deadlines for notices, certifications and claims.",
    ehr: [
      "Referral intake and admission records",
      "Care plans and visit notes",
      "Document management for physician orders, certifications and recertifications",
      "Visit scheduling for clinical staff",
    ],
    billing: [
      "Home health NOA and hospice NOE filed within 5 calendar days",
      "Home health 30-day PDGM periods and final claims",
      "Hospice levels of care, benefit periods and recertifications",
      "Institutional claims (UB-04 / 837I)",
    ],
  },
  {
    id: "dental",
    billingSlug: "dental-billing",
    name: "Dental",
    intro: "Dental practices bill dental plans with CDT codes and attachments, and sometimes bill medical plans for dental procedures.",
    ehr: [
      "Patient intake and medical history",
      "Treatment and procedure notes",
      "Document management for X-rays, periodontal charts and narratives",
      "Appointment scheduling and reminders",
    ],
    billing: [
      "Insurance verification and benefits breakdowns",
      "CDT coding and ADA claims",
      "Pre-authorizations and claim attachments",
      "Medical insurance billing for eligible dental procedures",
    ],
  },
  {
    id: "physical-therapy",
    billingSlug: "physical-occupational-therapy-billing",
    name: "Physical & Occupational Therapy",
    intro: "Therapy practices document evaluations, plans of care and timed treatment minutes for every visit.",
    ehr: [
      "PT and OT evaluation templates",
      "Plans of care with goals and certification dates",
      "Daily notes with timed treatment minutes",
      "Progress reports and re-evaluations",
    ],
    billing: [
      "Evaluation codes (CPT 97161–97163, 97165–97167)",
      "Timed codes billed under the 8-minute rule",
      "GP, GO, CQ and CO modifiers",
      "KX modifier at the Medicare therapy threshold",
    ],
  },
  {
    id: "asc-anesthesia",
    billingSlug: "asc-anesthesia-billing",
    name: "ASC & Anesthesia",
    intro:
      "Ambulatory surgery centers and anesthesia providers bill procedures, implants and anesthesia time, each under its own rules.",
    ehr: [
      "Pre-operative assessment templates",
      "Procedure and operative notes",
      "Anesthesia records with start and end times",
      "Document management for consents and implant records",
    ],
    billing: [
      "Anesthesia base, time and modifying units with ASA codes",
      "Anesthesia modifiers (AA, QK, QX, QY, QZ) and physical status modifiers",
      "ASC facility claims with multiple-procedure rules",
      "Implants and supplies billed where payers allow",
    ],
  },
  {
    id: "ambulance-ems",
    billingSlug: "ambulance-ems-billing",
    name: "Ambulance & EMS",
    intro:
      "Ambulance services bill each transport by level of service and mileage, and need medical-necessity documentation for every trip.",
    ehr: [
      "Patient and trip records",
      "Document management for run reports and physician certification statements",
      "Facility and contract account records",
      "Configurable intake forms for transport requests",
    ],
    billing: [
      "Level-of-service codes (HCPCS A0426–A0429) and mileage (A0425)",
      "Origin and destination modifiers",
      "Physician certification statements for non-emergency transports",
      "Medicare, Medicaid, facility and patient billing",
    ],
  },
  {
    id: "cardiology",
    billingSlug: "cardiology-billing",
    name: "Cardiology",
    intro: "Cardiology combines office visits with diagnostic tests, procedures and device monitoring, many needing prior authorization.",
    ehr: [
      "Cardiac assessment and follow-up templates",
      "Orders and results for echo, stress tests and Holter monitoring",
      "Medication management and referrals",
      "Device check and remote monitoring documentation",
    ],
    billing: [
      "Echocardiography, stress test and Holter coding",
      "Professional and technical components (modifiers 26 and TC)",
      "Device interrogation and remote monitoring codes",
      "Prior authorization for imaging and procedures",
    ],
  },
  {
    id: "lab-pathology",
    billingSlug: "lab-pathology-billing",
    name: "Lab & Pathology",
    intro: "Labs bill many tests per order, each needing a valid diagnosis, the right CPT code and the lab's CLIA number.",
    ehr: [
      "Test order intake from referring providers",
      "Patient and referring provider records",
      "Document management for requisitions and results",
      "Client account records",
    ],
    billing: [
      "Lab and pathology CPT coding, including panels",
      "CLIA number and QW modifier on claims",
      "Medical-necessity checks against NCDs and LCDs, with ABNs",
      "Professional and technical components (modifiers 26 and TC)",
    ],
  },
];

/** Each specialty's own page, e.g. /specialties/wound-care-ehr. */
export const specialtySlug = (s: Specialty) => `${s.id}-ehr`;
export const specialtyHref = (s: Specialty) => `/specialties/${specialtySlug(s)}`;
export const specialtyBySlug = (slug: string) => SPECIALTIES.find((s) => specialtySlug(s) === slug);
