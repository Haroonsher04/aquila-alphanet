import { BILLING_SERVICES, billingServiceBySlug } from "@/content/billing-services";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Specialty billing services by AlphaNets Solutions";

export function generateStaticParams() {
  return BILLING_SERVICES.map((b) => ({ slug: b.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const b = billingServiceBySlug((await params).slug) ?? BILLING_SERVICES[0];
  return ogImage({ theme: "alphanet", title: `${b.name} Services`, subtitle: b.intro });
}
