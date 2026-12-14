/** Aquila EHR/PMS and RCM pricing, from the AquilaEHR Software License Agreement and RCM Partnership Model (Dec 2026). */
export type Plan = {
  name: string;
  price: number;
  /** Short line under the price. */
  summary: string;
  /** "Everything in …" line shown above the feature list. */
  includesAll?: string;
  features: string[];
  addOns?: string[];
};

export const PLANS: Plan[] = [
  {
    name: "EHR Primary",
    price: 150,
    summary: "Core clinical EHR for providers.",
    features: [
      "Clinical Documentation – Encounter",
      "Patient Portal",
      "Scheduling",
      "Messages",
      "Document Management",
      "Telehealth",
      "Email Reminders",
      "User Management",
    ],
    addOns: ["E-Prescribing – $50/month/provider", "SMS Reminders – $0.20 per reminder", "E-Faxing – $0.80 per page (sent/received)"],
  },
  {
    name: "EHR Pro",
    price: 350,
    summary: "EHR with AI and integrations.",
    includesAll: "Everything in EHR Primary, plus:",
    features: [
      "E-Prescribing",
      "AI Assistant – command-based, hands-free navigation and tasks",
      "AI Chatbot – support from clinical flow to billing queries",
      "AI Scribe – turns doctor-patient conversations into notes in real time",
      "Specialty-Based Template Designer",
      "API Integrations",
      "Lab Integrations",
      "Immunization Registry",
    ],
  },
  {
    name: "PM Primary",
    price: 150,
    summary: "Practice management and billing.",
    features: [
      "Scheduling",
      "Electronic Claims",
      "Claim Scrubbing",
      "Patient Statements",
      "Electronic Remittance Advice (ERA)",
      "Follow-Up & Denial Management",
      "Reports",
    ],
  },
  {
    name: "PM Pro",
    price: 350,
    summary: "Practice management with AI billing tools.",
    includesAll: "Everything in PM Primary, plus:",
    features: [
      "AI Assistant – command-based, hands-free navigation and tasks",
      "AI Chatbot – support from clinical flow to billing queries",
      "AI Scan – reads face sheets, insurance cards and driver's licenses into Aquila",
      "AI Coding – suggests accurate codes from patient records and notes",
      "AI Denial Manager – pulls denial details from ERAs into a resolution workflow",
      "AI Claim Scrubbing – raises clean-claim rates",
      "API Integrations",
    ],
  },
];

export const BUNDLE: Plan = {
  name: "EHR + PM",
  price: 500,
  summary: "The complete platform: everything in EHR Pro and PM Pro.",
  includesAll: "Everything in EHR Pro and PM Pro",
  features: ["Save $200/month per provider compared with EHR Pro + PM Pro bought separately ($700)."],
};

export const ADD_ONS: { name: string; price: string }[] = [
  { name: "E-Prescribing (EHR Primary)", price: "$50 /month /provider" },
  { name: "SMS Reminders", price: "$0.20 per reminder" },
  { name: "E-Faxing (sent or received)", price: "$0.80 per page" },
  { name: "Real-Time Eligibility", price: "$0.30 per transaction" },
];

export const SERVICES_FEES: { name: string; price: string }[] = [
  { name: "Setup Fee", price: "Waived" },
  { name: "Data Migration", price: "$2,000 one-time" },
  { name: "Data Export", price: "$2,000 one-time" },
  { name: "Development Customizations", price: "$1,500 one-time" },
  { name: "Yearly Software Maintenance", price: "$1,500 /year" },
];

export const RCM_TIERS: { level: string; collections: string; fee: string }[] = [
  { level: "Level 1", collections: "$1 – $49,999", fee: "3.99%" },
  { level: "Level 2", collections: "$50,000 – $99,999", fee: "2.99%" },
  { level: "Level 3", collections: "$100,000+", fee: "1.99%" },
];

/** Partner / billing-company pricing: discussed case by case on the services needed. */
export const CUSTOM_PLANS: {
  name: string;
  summary: string;
  points: string[];
  cta: { label: string; href: string };
  more?: { label: string; href: string };
}[] = [
  {
    name: "Channel Partners",
    summary: "Resell or refer Aquila EHR/PMS to practices in your network.",
    points: [
      "Partner pricing discussed on the practices you bring and the services they need",
      "Help US medical practices adopt Aquila EHR/PMS",
    ],
    cta: { label: "Become a Partner", href: "/contact" },
    more: { label: "Channel Partners", href: "/channel-partners" },
  },
  {
    name: "Billing Companies",
    summary: "Run your billing clients on Aquila EHR/PMS.",
    points: [
      "Pricing discussed on the number of practices, providers and modules you need",
      "Claims, ERA posting, denial management and reports for your clients",
    ],
    cta: { label: "Discuss Pricing", href: "/contact" },
  },
];
