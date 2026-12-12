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
    title: "Aquila EHR/PMS | AI-Powered EHR & Practice Management Software",
    description:
      "AI-powered EHR, practice management and medical billing for US clinics and hospitals: e-prescribing, claims, patient portal, telehealth and AI scribe.",
  },
  credentialing: {
    title: "Credentialing Management System | Provider Credentialing Software",
    description:
      "Provider credentialing software for credentials, payer enrollment, expiration tracking and compliance documentation, built by AlphaNets Solutions.",
  },
  ticketing: {
    title: "Ticketing Management System | Help Desk & Support Software",
    description:
      "Help desk and ticketing software for support teams: ticket routing, SLAs and escalation, customer responses and analytics, built by AlphaNets Solutions.",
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
