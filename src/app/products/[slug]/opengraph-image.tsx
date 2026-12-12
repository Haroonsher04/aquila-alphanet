import { PRODUCTS, PRODUCT_LINKS, productBySlug } from "@/content/products";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "AlphaNets Solutions product";

export function generateStaticParams() {
  return PRODUCT_LINKS.map((l) => ({ slug: l.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const link = productBySlug((await params).slug) ?? PRODUCT_LINKS[0];
  if (link.key === "aquila") {
    return ogImage({
      theme: "aquila",
      title: "AI-Powered EHR & Practice Management",
      subtitle: "EHR, practice management, billing and RCM, patient portal, telehealth and AI scribe in one platform.",
    });
  }
  return ogImage({ theme: "alphanet", title: PRODUCTS[link.key].name, subtitle: link.tag });
}
