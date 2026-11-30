import type { Metadata } from "next";
import { CONTACT } from "@/content/site";

/**
 * SEO helpers shared by every page.
 *
 * Two audiences, two strategies:
 *  - AlphaNet Solutions (software services): worldwide. No geo restriction; pages mention
 *    the markets we sell into (US, UK, Australia, Canada, Middle East, Pakistan).
 *  - Aquila EHR/PMS and RCM / medical billing: United States only (practices, clinics,
 *    hospitals). Those pages carry areaServed = US and US-specific wording.
 */
export const SITE_URL = "https://alphanetssolutions.com";
export const SITE_NAME = "AlphaNet Solutions";
export const ORG_LEGAL_NAME = "AlphaNet Solutions – HASH LLC";
export const OG_IMAGE = "/opengraph-image";

/** Markets the software-services pages are written for. */
export const GLOBAL_MARKETS = ["United States", "United Kingdom", "Australia", "Canada", "United Arab Emirates", "Pakistan"];

type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Use the title as-is instead of appending " | AlphaNet Solutions". */
  absoluteTitle?: boolean;
  image?: string;
  noindex?: boolean;
};

/** Builds per-page metadata: title, description, canonical, Open Graph and Twitter card. */
export function pageMeta({ title, description, path, keywords, absoluteTitle, image, noindex }: PageMeta): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const img = image ?? OG_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** Organization schema for AlphaNet Solutions (rendered once, in the root layout). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: ORG_LEGAL_NAME,
    alternateName: ["AlphaNets Solutions", "HASH LLC"],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/alphanet-logo.png`,
    slogan: "Ideas, Technology, Impact",
    foundingDate: "2014",
    description:
      "AlphaNet Solutions is a software and healthcare technology company specializing in custom software development, EHR/PM solutions, Revenue Cycle Management (RCM), cloud and DevOps services, API integrations, AI automation, and product modernization.",
    email: CONTACT.email,
    telephone: "+1-914-898-9007",
    faxNumber: "+1-914-898-9216",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1001 S Main St, Ste 600",
      addressLocality: "Kalispell",
      addressRegion: "MT",
      postalCode: "59901",
      addressCountry: "US",
    },
    areaServed: "Worldwide",
    sameAs: [CONTACT.linkedin, CONTACT.instagram],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT.email,
        telephone: "+1-914-898-9007",
        availableLanguage: ["English", "Urdu"],
        areaServed: "Worldwide",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

/** A professional service offered by AlphaNet, scoped to the markets it is sold into. */
export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
  areaServed,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed: string | string[];
}) {
  const areas = (Array.isArray(areaServed) ? areaServed : [areaServed]).map((a) => ({ "@type": "Country", name: a }));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: areas.length === 1 ? areas[0] : areas,
  };
}
