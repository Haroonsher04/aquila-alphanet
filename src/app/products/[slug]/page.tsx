import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { JsonLd } from "@/components/JsonLd";
import { PRODUCTS, PRODUCT_LINKS, productBySlug } from "@/content/products";
import { BRAND, aquilaJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_LINKS.map((l) => ({ slug: l.slug }));
}

/** Search title and description per product; Aquila EHR/PMS targets US practices. */
const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  aquila: {
    title: "EHR, Practice Management & Medical Billing Software | Aquila",
    description:
      "Aquila EHR/PMS: AI-powered EHR, medical practice management and medical billing software for US practices, with e-prescribing, claims, patient portal and telehealth.",
  },
  credentialing: {
    title: "Provider Credentialing Software & Credentialing Services",
    description:
      "Provider credentialing software plus done-for-you credentialing services: payer enrollment, re-credentialing and expiration tracking for US practices.",
  },
  salesforce: {
    title: "Healthcare Salesforce Solutions | Ticketing, Scrum & Team Chat",
    description:
      "Log tickets, run Scrum workflows for software teams, chat as a team, assign work and track progress in one platform, built by AlphaNets Solutions.",
  },
  erp: {
    title: "ERP Software for Every Business | AlphaNets Solutions",
    description:
      "Cloud ERP for businesses of any size: finance and accounting, HR and payroll, inventory, purchasing, sales and real-time reports in one system.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const link = productBySlug((await params).slug);
  if (!link) return {};
  const seo = PRODUCT_SEO[link.key] ?? { title: `${PRODUCTS[link.key].name} | ${BRAND}`, description: link.tag };
  return pageMeta({ ...seo, path: link.href });
}

export default async function ProductPage({ params }: Props) {
  const link = productBySlug((await params).slug);
  if (!link) notFound();
  return (
    <main>
      {link.key === "aquila" && <JsonLd data={aquilaJsonLd} />}
      <ProductView productKey={link.key} />
    </main>
  );
}
