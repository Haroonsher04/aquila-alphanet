import { COMPETITORS, compareSlug, competitorBySlug } from "@/content/compare";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Aquila EHR/PMS comparison";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: compareSlug(c) }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = competitorBySlug((await params).slug) ?? COMPETITORS[0];
  return ogImage({ theme: "aquila", title: `Aquila EHR vs ${c.name}`, subtitle: "Features, billing and pricing model compared" });
}
