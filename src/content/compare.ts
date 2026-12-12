/**
 * "Aquila EHR vs X" comparison pages.
 * Competitor facts come from each vendor's own public pricing / product pages, checked December 2026.
 * Keep the tone fair: say where the other product is a good fit, never claim what we can't source.
 */
export type CompareRow = { label: string; aquila: string; other: string };
export type Faq = { q: string; a: string };
export type Competitor = {
  id: string;
  name: string;
  /** One-line positioning used in meta description and the hero. */
  summary: string;
  about: string[];
  pricing: string[];
  rows: CompareRow[];
  /** When the competitor is the better fit. */
  goodFit: string[];
  /** When Aquila EHR/PMS is worth a look. */
  considerAquila: string[];
  faqs: Faq[];
};

export const CHECKED = "December 2026";

const AQUILA_PRICING = "Quoted per practice. Contact us for pricing and a demo.";

export const COMPETITORS: Competitor[] = [
  {
    id: "tebra",
    name: "Tebra",
    summary:
      "Compare Aquila EHR/PMS and Tebra (formerly Kareo + PatientPop) on EHR, practice management, billing, patient engagement and pricing model.",
    about: [
      "Tebra is a cloud platform for independent practices, formed when Kareo and PatientPop came together. It sells EHR, billing, telehealth and patient experience and marketing tools as plans you combine.",
      "Tebra's pricing page lists five plans: Practice Automation (all in one), EHR+, Patient Experience + Marketing, EHR Starter and Billing Starter. It also lists AI add-ons: AI Note Assist, AI Billing Assistant and AI Smart Staff.",
    ],
    pricing: [
      "Tebra's pricing page does not show dollar amounts; it asks practices to request a quote based on provider count, features, implementation needs and claim volume.",
      "A subscription covers one prescribing provider (MD, DO, NP or PA) with unlimited non-clinical staff. A lower-priced tier exists for providers billing 100 claims or fewer a month.",
      "Tebra lists separate one-time and yearly fees for controlled-substance prescribing (EPCS) and PDMP access.",
    ],
    rows: [
      { label: "Pricing model", aquila: AQUILA_PRICING, other: "Per prescribing provider, by plan; quote-based on Tebra's pricing page" },
      { label: "EHR & clinical notes", aquila: "SOAP notes, specialty templates, problem lists, document management", other: "Included in EHR Starter, EHR+ and Practice Automation" },
      { label: "Practice management & scheduling", aquila: "Multi-provider, multi-location scheduling, registration, eligibility", other: "Included in every plan except Patient Experience + Marketing" },
      { label: "Billing & claims", aquila: "837P / 837I / 837D, 999, 277CA, 835 ERA, denials, patient statements", other: "Included in Billing Starter, EHR+ and Practice Automation" },
      { label: "Clearinghouse choice", aquila: "Connects to Office Ally, Waystar, Stedi or Apex EDI (Ensora) via SFTP or API", other: "Built into Tebra Billing" },
      { label: "Patient portal & intake", aquila: "Portal, online intake forms, e-signatures, secure messaging", other: "Patient experience tools in Practice Automation and Patient Experience + Marketing" },
      { label: "Telehealth", aquila: "Included", other: "Included in EHR+ and Practice Automation" },
      { label: "AI", aquila: "AI-assisted SOAP notes and AI Scribe integrations, with provider review", other: "AI Note Assist, AI Billing Assistant, AI Smart Staff add-ons" },
      { label: "Interoperability", aquila: "HL7, FHIR, CCDA, EDI, APIs, SFTP", other: "See Tebra for current interfaces" },
    ],
    goodFit: [
      "You want EHR, billing and practice marketing (web profiles, reviews, Google Business Profile) from one vendor.",
      "You are a small independent practice that bills under 100 claims a month and wants a lower-volume tier.",
    ],
    considerAquila: [
      "You want EHR, practice management, patient portal and revenue cycle in one platform, with your choice of clearinghouse.",
      "Your specialty needs its own templates and billing rules, for example wound care, podiatry or behavioral health.",
      "You want a team that can build custom workflows, integrations and reports around how your practice works.",
    ],
    faqs: [
      { q: "Is Aquila EHR/PMS an alternative to Tebra?", a: "Yes. Both combine EHR, practice management and billing for US practices. Aquila EHR/PMS adds a patient portal, revenue cycle tools and AI documentation in one platform and lets you connect the clearinghouse you prefer." },
      { q: "How is Tebra priced?", a: "Tebra prices per prescribing provider by plan and asks practices to request a quote. Its pricing page lists a lower tier for providers billing 100 claims or fewer a month." },
      { q: "Can I move my data from Tebra or Kareo to Aquila EHR/PMS?", a: "Talk to our team about your data. Aquila EHR/PMS supports HL7, FHIR, CCDA and EDI, which are the standard formats used to move patient and billing data." },
    ],
  },
  {
    id: "athenahealth",
    name: "athenahealth",
    summary:
      "Compare Aquila EHR/PMS and athenahealth's athenaOne on EHR, revenue cycle, patient engagement and pricing model for US practices.",
    about: [
      "athenahealth's main product, athenaOne, combines EHR, revenue cycle management and patient engagement in one cloud platform used by practices across the US.",
      "athenahealth also runs billing work for its clients, such as payment posting and co-sourced revenue cycle tasks, as part of the service.",
    ],
    pricing: [
      "athenahealth says athenaOne's cost is based on a percentage of the practice's collections, and asks practices to reach out for custom pricing.",
      "athenahealth does not publish the percentage on its website. Because the fee follows collections, the monthly bill rises as the practice collects more.",
    ],
    rows: [
      { label: "Pricing model", aquila: AQUILA_PRICING, other: "Percentage of collections; custom quote" },
      { label: "EHR & clinical notes", aquila: "SOAP notes, specialty templates, problem lists, document management", other: "Included in athenaOne" },
      { label: "Practice management & scheduling", aquila: "Multi-provider, multi-location scheduling, registration, eligibility", other: "Included in athenaOne" },
      { label: "Billing & claims", aquila: "837P / 837I / 837D, 999, 277CA, 835 ERA, denials, patient statements", other: "Included, with athenahealth-run revenue cycle services" },
      { label: "Who does the billing work", aquila: "Your team or your billing company, using Aquila's RCM tools", other: "Shared with athenahealth's revenue cycle team" },
      { label: "Patient portal & engagement", aquila: "Portal, online intake forms, e-signatures, secure messaging", other: "Included in athenaOne" },
      { label: "AI", aquila: "AI-assisted SOAP notes and AI Scribe integrations, with provider review", other: "AI features built into athenaOne" },
      { label: "Interoperability", aquila: "HL7, FHIR, CCDA, EDI, APIs, SFTP", other: "See athenahealth for current interfaces" },
    ],
    goodFit: [
      "You want the vendor to take on much of the billing work, and paying a share of collections suits you.",
      "You want a large, established network of practices on one platform.",
    ],
    considerAquila: [
      "You prefer a software price that does not grow with your collections.",
      "You keep billing in-house or with your own billing company and want full RCM tools: claims, ERA posting, denials and statements.",
      "You want specialty templates and custom workflows built around your practice.",
    ],
    faqs: [
      { q: "Is Aquila EHR/PMS an alternative to athenahealth?", a: "Yes. Both cover EHR, practice management, patient engagement and revenue cycle for US practices. The main difference is the model: athenahealth charges a percentage of collections and shares billing work, while Aquila EHR/PMS is software your team or billing company runs." },
      { q: "How does athenahealth charge?", a: "athenahealth says athenaOne is priced as a percentage of the practice's collections and gives custom quotes. The rate is not published on its website." },
      { q: "Can my billing company use Aquila EHR/PMS?", a: "Yes. Aquila EHR/PMS includes claim submission, clearinghouse connections, ERA posting, denial management and patient statements for billing teams." },
    ],
  },
  {
    id: "advancedmd",
    name: "AdvancedMD",
    summary:
      "Compare Aquila EHR/PMS and AdvancedMD on EHR, practice management, billing, AI tools, setup and published pricing.",
    about: [
      "AdvancedMD sells cloud EHR, practice management and patient engagement software, either separately or as a bundle, with pricing set by specialty.",
      "AdvancedMD also offers managed billing (revenue cycle services) and AI tools as add-ons.",
    ],
    pricing: [
      "AdvancedMD publishes per-provider monthly prices by specialty: $429–$1,070 for medical specialties and $130–$399 for mental health. A provider means a mid-level clinician or higher.",
      "Low-volume practices can pay per claim instead: $1.08–$2.17 per claim for practice management with EHR.",
      "Managed billing runs 4–8% of collections. AI tools are $100 per provider a month or $0.99 per encounter. Setup and data migration fees are listed separately, and onboarding is about 90 days.",
    ],
    rows: [
      { label: "Pricing model", aquila: AQUILA_PRICING, other: "Published per-provider monthly prices by specialty, or per-claim pricing" },
      { label: "EHR & clinical notes", aquila: "SOAP notes, specialty templates, problem lists, document management", other: "Included in EHR bundles" },
      { label: "Practice management & scheduling", aquila: "Multi-provider, multi-location scheduling, registration, eligibility", other: "Included" },
      { label: "Billing & claims", aquila: "837P / 837I / 837D, 999, 277CA, 835 ERA, denials, patient statements", other: "Included; managed billing available at 4–8% of collections" },
      { label: "Patient portal & engagement", aquila: "Portal, online intake forms, e-signatures, secure messaging", other: "Patient engagement software, sold separately or bundled" },
      { label: "Telehealth", aquila: "Included", other: "Included" },
      { label: "AI", aquila: "AI-assisted SOAP notes and AI Scribe integrations, with provider review", other: "Add-on: $100 per provider a month or $0.99 per encounter" },
      { label: "Setup & onboarding", aquila: "Planned with your team", other: "Setup fees up to $6,000; data migration $800–$2,000; about 90 days" },
      { label: "Interoperability", aquila: "HL7, FHIR, CCDA, EDI, APIs, SFTP", other: "See AdvancedMD for current interfaces" },
    ],
    goodFit: [
      "You want published, specialty-based prices you can check before a sales call.",
      "You are a low-volume practice and per-claim pricing suits you.",
    ],
    considerAquila: [
      "You want AI documentation, patient portal and revenue cycle in one platform rather than separate add-ons.",
      "You want your choice of clearinghouse: Office Ally, Waystar, Stedi or Apex EDI (Ensora).",
      "You need specialty templates or custom workflows built around your practice.",
    ],
    faqs: [
      { q: "Is Aquila EHR/PMS an alternative to AdvancedMD?", a: "Yes. Both offer cloud EHR, practice management, billing and patient engagement for US practices. Aquila EHR/PMS includes AI documentation and revenue cycle tools in one platform and connects to the clearinghouse you choose." },
      { q: "How much does AdvancedMD cost?", a: "AdvancedMD's pricing page lists $429–$1,070 per provider a month for medical specialties and $130–$399 for mental health, or $1.08–$2.17 per claim for practice management with EHR. AI tools and managed billing cost extra." },
      { q: "How do I get Aquila EHR/PMS pricing?", a: "Request a demo and our team will quote based on your practice size, specialty and the modules you need." },
    ],
  },
];

export const compareSlug = (c: Competitor) => `aquila-ehr-vs-${c.id}`;
export const compareHref = (c: Competitor) => `/compare/${compareSlug(c)}`;
export const competitorBySlug = (slug: string) => COMPETITORS.find((c) => compareSlug(c) === slug);
