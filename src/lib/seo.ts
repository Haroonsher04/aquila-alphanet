import type { Metadata } from "next";
import { CONTACT } from "@/content/site";

/** One canonical address for the whole site (no www). */
export const SITE_URL = "https://alphanetssolutions.com";
export const BRAND = "AlphaNets Solutions";
export const LEGAL_NAME = "AlphaNets Solutions – HASH LLC";

/** Per-page metadata: keyword title, description, canonical URL and social preview text. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: BRAND, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: LEGAL_NAME,
  alternateName: ["AlphaNets Solutions", "AlphaNet Solutions", "HASH LLC"],
  url: SITE_URL,
  logo: `${SITE_URL}/brand/alphanet-logo.png`,
  email: CONTACT.email,
  telephone: "+1-914-898-9007",
  foundingDate: "2014",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1001 S Main St Ste 600",
    addressLocality: "Kalispell",
    addressRegion: "MT",
    postalCode: "59901",
    addressCountry: "US",
  },
  sameAs: ["https://www.linkedin.com/company/aplhanetsolutions", "https://www.instagram.com/alphanet_solutions/"],
  knowsAbout: [
    "Custom software development",
    "Web and mobile app development",
    "Healthcare software development",
    "EHR and practice management systems",
    "Revenue cycle management",
    "Cloud and DevOps",
    "API integration",
    "AI automation",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const aquilaJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/products/aquila-ehr#software`,
  name: "Aquila EHR/PMS",
  alternateName: "Aquila EHR",
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Electronic Health Records and Practice Management",
  operatingSystem: "Web browser",
  url: `${SITE_URL}/products/aquila-ehr`,
  description:
    "AI-powered EHR, practice management and medical billing platform for US clinics and hospitals: e-prescribing, claims and clearinghouse integration, patient portal, telehealth, AI scribe and workflow automation.",
  featureList: [
    "Electronic Health Records (EHR)",
    "Practice Management System (PMS)",
    "E-prescribing including controlled substances",
    "Electronic claims 837P/837I, 999, 277CA, 835 ERA",
    "Clearinghouse integration",
    "Patient portal and telehealth",
    "AI scribe and AI agents",
    "Payment processing",
  ],
  countriesSupported: "US",
  audience: { "@type": "Audience", audienceType: "Physicians, clinics, hospitals and medical practices" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
});
