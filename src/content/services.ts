import { SERVICES, type Service } from "./home";

/**
 * SEO landing pages for each AlphaNet software service (worldwide audience).
 * Body copy comes from SERVICES on the homepage; this adds the URL, the search-facing
 * title/description and the keywords each page is written for.
 * RCM is not here: it is a US-only healthcare service with its own page (/medical-billing-services).
 */
export type ServicePage = {
  slug: string;
  service: Service;
  /** <title> — primary keyword first, under ~60 characters with the brand suffix. */
  seoTitle: string;
  /** Meta description — under ~160 characters. */
  description: string;
  h1: string;
  keywords: string[];
  serviceType: string;
};

const svc = (title: string) => {
  const s = SERVICES.find((x) => x.title === title);
  if (!s) throw new Error(`Unknown service: ${title}`);
  return s;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "custom-software-development",
    service: svc("Custom Software Development"),
    seoTitle: "Custom Software Development Company",
    description:
      "Custom software development for businesses in the US, UK, Australia and worldwide — planning, architecture, integration and production deployment by one senior team.",
    h1: "Custom Software Development Services",
    keywords: ["custom software development company", "bespoke software development", "software development services", "offshore software development", "custom software development USA", "software development company UK"],
    serviceType: "Custom software development",
  },
  {
    slug: "web-mobile-app-development",
    service: svc("Web & Mobile Application Development"),
    seoTitle: "Web & Mobile App Development Company",
    description:
      "Responsive web apps and iOS & Android mobile apps built for performance, scalability and long-term growth. Web and mobile app development for clients worldwide.",
    h1: "Web & Mobile Application Development",
    keywords: ["web app development company", "mobile app development company", "iOS and Android app development", "web development services", "app development Pakistan"],
    serviceType: "Web and mobile application development",
  },
  {
    slug: "healthcare-software-development",
    service: svc("Healthcare Software & EHR/PM Solutions"),
    seoTitle: "Healthcare Software Development & EHR Development",
    description:
      "Healthcare software development: EHR, practice management, patient portals, HL7, FHIR and EDI integrations, ePrescribing, labs and eFax — built by a team with 11+ years in healthcare IT.",
    h1: "Healthcare Software Development & EHR/PM Solutions",
    keywords: ["healthcare software development company", "EHR software development", "custom EHR development", "practice management software development", "HL7 FHIR integration", "healthcare app development"],
    serviceType: "Healthcare software development",
  },
  {
    slug: "ehr-white-label-deployment",
    service: svc("EHR/PM Deployment, Customization & Re-branding"),
    seoTitle: "White-Label EHR Deployment & Customization",
    description:
      "Launch a branded EHR/PM without rebuilding from scratch: deployment, database migration, cloud hosting, UI customization and white-label re-branding of existing EHR/PM systems.",
    h1: "EHR/PM Deployment, Customization & Re-branding",
    keywords: ["white label EHR", "EHR customization services", "EHR deployment", "white label practice management software", "rebrand EHR software"],
    serviceType: "EHR deployment and white-label customization",
  },
  {
    slug: "cloud-devops-services",
    service: svc("Cloud & DevOps Services"),
    seoTitle: "Cloud & DevOps Services — AWS, Azure, DigitalOcean",
    description:
      "Cloud and DevOps services on AWS, Microsoft Azure and DigitalOcean: infrastructure setup, CI/CD pipelines, database migration, monitoring, backups and production releases.",
    h1: "Cloud & DevOps Services",
    keywords: ["DevOps services", "cloud consulting services", "AWS DevOps company", "Azure cloud services", "CI/CD pipeline setup", "cloud migration services"],
    serviceType: "Cloud and DevOps services",
  },
  {
    slug: "api-system-integration",
    service: svc("API & System Integration"),
    seoTitle: "API Development & System Integration Services",
    description:
      "API and system integration services: REST APIs, healthcare interfaces, payment systems, ePrescribing, laboratories, clearinghouses, eFax and AI services connected securely.",
    h1: "API & System Integration Services",
    keywords: ["API integration services", "system integration company", "REST API development", "third-party API integration", "healthcare integration services"],
    serviceType: "API and system integration",
  },
  {
    slug: "ai-workflow-automation",
    service: svc("AI & Workflow Automation"),
    seoTitle: "AI Development & Workflow Automation Services",
    description:
      "Practical AI for new and existing software: AI-assisted documentation, AI scribes, intelligent workflow automation, data processing and conversational interfaces.",
    h1: "AI & Workflow Automation Services",
    keywords: ["AI development company", "AI integration services", "workflow automation services", "AI scribe development", "business process automation"],
    serviceType: "AI integration and workflow automation",
  },
  {
    slug: "ui-ux-design-modernization",
    service: svc("UI/UX Design & Product Modernization"),
    seoTitle: "UI/UX Design & Legacy App Modernization",
    description:
      "UI/UX design and product modernization: turn outdated applications into modern, responsive digital products while keeping the business logic that already works.",
    h1: "UI/UX Design & Product Modernization",
    keywords: ["UI UX design services", "legacy application modernization", "software modernization services", "product redesign", "frontend modernization"],
    serviceType: "UI/UX design and product modernization",
  },
  {
    slug: "branding-logo-design",
    service: svc("Branding & Logo Design"),
    seoTitle: "Branding & Logo Design for Software Products",
    description:
      "Logo design, product branding, color systems, typography and application themes for software companies — with branding built directly into your product's UI.",
    h1: "Branding & Logo Design",
    keywords: ["logo design services", "software product branding", "brand identity design", "app branding", "tech company logo design"],
    serviceType: "Branding and logo design",
  },
  {
    slug: "software-support-maintenance",
    service: svc("Software Support & Maintenance"),
    seoTitle: "Software Support & Maintenance Services",
    description:
      "Ongoing software support and maintenance: troubleshooting, monitoring, enhancements, bug fixes, release management and infrastructure assistance.",
    h1: "Software Support & Maintenance",
    keywords: ["software maintenance services", "application support services", "software support company", "bug fixing services", "application monitoring"],
    serviceType: "Software support and maintenance",
  },
];

export const RCM_PATH = "/medical-billing-services";

export const servicePageBySlug = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);

/** Where a homepage service links to: its landing page, or the RCM page for RCM. */
export function serviceHref(title: string): string {
  const page = SERVICE_PAGES.find((p) => p.service.title === title);
  return page ? `/services/${page.slug}` : RCM_PATH;
}
