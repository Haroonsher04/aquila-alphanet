/** Third-party integrations shown on /integrations. */
export type Integration = { name: string; url?: string; body: string };
export type IntegrationGroup = { id: string; title: string; intro: string; items: Integration[]; agents?: Integration[] };

export const INTEGRATIONS: IntegrationGroup[] = [
  {
    id: "clearinghouses",
    title: "Clearinghouses",
    intro:
      "Aquila EHR/PM sends claims electronically and brings payer responses back into the system, so billing teams can submit, track and get paid from one place.",
    items: [
      {
        name: "Office Ally",
        url: "https://www.officeally.com",
        body: "A widely used U.S. clearinghouse for electronic claim submission (837P/837I), eligibility checks, claim status and electronic remittance (ERA/835), popular with small and mid-size practices.",
      },
      {
        name: "Waystar",
        url: "https://www.waystar.com",
        body: "An enterprise healthcare payments platform covering claims, eligibility and benefits, claim status, denial management and remittance, with strong payer connectivity and claim editing before submission.",
      },
      {
        name: "Stedi",
        url: "https://www.stedi.com",
        body: "A modern, API-first healthcare clearinghouse for real-time eligibility checks, claim submission, claim status and ERAs, built for fast, developer-friendly integration with EHR and billing software.",
      },
      {
        name: "Apex EDI (Ensora Clearinghouse)",
        url: "https://ensorahealth.com/product/clearinghouse/",
        body: "A long-standing clearinghouse, now known as Ensora Clearinghouse, that scrubs claims for errors before they reach the payer, checks eligibility and returns ERAs and claim status updates.",
      },
    ],
  },
  {
    id: "e-prescribing",
    title: "E-Prescribing / Controlled Drugs",
    intro: "Providers prescribe electronically from the patient chart, including controlled substances, without leaving Aquila EHR/PM.",
    items: [
      {
        name: "MDToolbox",
        url: "https://www.mdtoolbox.com",
        body: "A Surescripts-connected, EPCS-certified e-prescribing solution. It sends new prescriptions, refills and cancellations straight to pharmacies and supports Electronic Prescribing of Controlled Substances (Schedule II–V) with the required identity proofing and two-factor authentication.",
      },
    ],
  },
  {
    id: "e-faxing",
    title: "E-Faxing",
    intro: "Referrals, records and orders still move by fax in healthcare. Aquila EHR/PM sends and receives them digitally.",
    items: [
      {
        name: "Humble Fax",
        url: "https://www.humblefax.com",
        body: "An online fax service with an API for sending and receiving faxes without a fax machine. Incoming faxes such as referrals and lab results arrive digitally, and documents can be faxed out directly from the patient record.",
      },
    ],
  },
  {
    id: "ai-agents",
    title: "AI-Agents",
    intro:
      "Aquila EHR/PM brings AI agents into everyday clinical and front-office work through its integration with Sully AI, so routine tasks are handled automatically and the care team focuses on patients.",
    items: [
      {
        name: "Sully AI",
        url: "https://www.sully.ai",
        body: "A platform of specialized AI agents for healthcare that work alongside clinicians and staff and connect with the EHR. In Aquila EHR/PM, these agents cover the visit from the first call to the final claim.",
      },
    ],
    agents: [
      {
        name: "AI Scribe",
        body: "Listens to the patient visit and drafts the clinical note (such as a SOAP note) in real time, so providers spend less time typing and more time with the patient. The provider reviews and signs the note.",
      },
      {
        name: "AI Receptionist",
        body: "Answers patient calls, books, reschedules and confirms appointments, and handles common front-desk questions around the clock, reducing missed calls and no-shows.",
      },
      {
        name: "AI Coder",
        body: "Reads the signed visit note and suggests accurate ICD-10 and CPT codes, helping build clean claims, reduce denials and speed up reimbursement. Coders and providers review before submission.",
      },
      {
        name: "AI Consultant",
        body: "Gives providers quick clinical answers and research support during their day, such as guidelines, drug information and differential considerations, to support decision-making.",
      },
      {
        name: "AI Dictator",
        body: "Turns the provider's voice into text, so notes, letters and orders can be dictated hands-free and placed directly into the patient chart.",
      },
    ],
  },
  {
    id: "payment-gateway",
    title: "Payment Gateway",
    intro: "Patients pay their balances easily, and payments post back to their accounts in Aquila EHR/PM.",
    items: [
      {
        name: "Stripe",
        url: "https://stripe.com",
        body: "A secure online payment platform used to collect patient payments, copays and outstanding balances by card and other methods, through online payment links or at the front desk.",
      },
    ],
  },
];
