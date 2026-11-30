import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductView } from "@/components/product/ProductView";
import { PRODUCTS, PRODUCT_LINKS, productBySlug, type ProductKey } from "@/content/products";
import { SITE_URL, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/**
 * Search-facing titles and descriptions per product.
 * Healthcare products (Aquila, WoundWise, PersonicEMR, Credentialing) target US practices only;
 * the Ticketing system is sold worldwide.
 */
const SEO: Record<ProductKey, { title: string; description: string; keywords: string[]; category: string; us: boolean }> = {
  aquila: {
    title: "Aquila EHR/PMS — Cloud EHR, Practice Management & Medical Billing Software for US Practices",
    description:
      "Aquila EHR/PMS: cloud-based EHR, practice management, patient portal, medical billing/RCM and AI scribe in one platform for US practices, clinics and multi-location groups.",
    keywords: [
      "EHR software",
      "cloud EHR",
      "EHR for small practices",
      "EHR and practice management software",
      "medical billing software",
      "EHR with integrated billing",
      "AI scribe EHR",
      "athenahealth alternative",
      "Tebra alternative",
      "Kareo alternative",
      "AdvancedMD alternative",
      "CollaborateMD alternative",
      "PracticeEHR alternative",
    ],
    category: "HealthApplication",
    us: true,
  },
  woundwise: {
    title: "WoundWise EHR/PMS — Wound Care EHR & Practice Management Software",
    description:
      "WoundWise EHR/PMS: wound care EHR software with wound assessment, photography, debridement and CTP documentation, wound-specific SOAP notes, billing and RCM for US wound care clinics.",
    keywords: ["wound care EHR", "wound care software", "wound care documentation software", "wound care billing software", "wound clinic EMR"],
    category: "HealthApplication",
    us: true,
  },
  personic: {
    title: "PersonicEMR — Configurable EMR & Practice Management Software",
    description:
      "PersonicEMR: a modern, configurable Electronic Medical Record and Practice Management platform with a template designer, SOAP notes and integrations for US practices.",
    keywords: ["EMR software", "configurable EMR", "EMR template designer", "practice management software", "SOAP note software"],
    category: "HealthApplication",
    us: true,
  },
  credentialing: {
    title: "Credentialing Management System — Provider Credentialing Software",
    description:
      "Provider credentialing software for US healthcare organizations: provider profiles, payer enrollment, expiration tracking and compliance documentation in one place.",
    keywords: ["provider credentialing software", "credentialing management system", "payer enrollment software", "medical credentialing software"],
    category: "BusinessApplication",
    us: true,
  },
  ticketing: {
    title: "Ticketing Management System — Help Desk & Support Ticketing Software",
    description:
      "Ticketing Management System: centralized support, service management and issue resolution with routing, SLA & escalation and analytics.",
    keywords: ["ticketing system", "help desk software", "support ticketing software", "service management software", "SLA management"],
    category: "BusinessApplication",
    us: false,
  },
};

export function generateStaticParams() {
  return PRODUCT_LINKS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const link = productBySlug((await params).slug);
  if (!link) return {};
  const s = SEO[link.key];
  return pageMeta({ title: s.title, absoluteTitle: true, description: s.description, path: link.href, keywords: s.keywords });
}

export default async function ProductPage({ params }: Props) {
  const link = productBySlug((await params).slug);
  if (!link) notFound();
  const p = PRODUCTS[link.key];
  const s = SEO[link.key];
  const features = p.sections.flatMap((sec) => sec.groups.map((g) => g.t));

  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: p.name,
            url: `${SITE_URL}${link.href}`,
            applicationCategory: s.category,
            operatingSystem: "Web browser (cloud-based)",
            description: p.intro[0],
            featureList: features,
            ...(s.us ? { countriesSupported: "US" } : {}),
            publisher: { "@id": `${SITE_URL}/#organization` },
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Our Products", path: "/#products" },
            { name: p.name, path: link.href },
          ]),
        ]}
      />
      <ProductView productKey={link.key} />
    </main>
  );
}
