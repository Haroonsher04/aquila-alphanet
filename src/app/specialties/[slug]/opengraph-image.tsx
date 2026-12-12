import { SPECIALTIES, specialtyBySlug, specialtySlug } from "@/content/specialties";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Aquila EHR/PMS specialty EHR and billing software";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: specialtySlug(s) }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = specialtyBySlug((await params).slug) ?? SPECIALTIES[0];
  return ogImage({ theme: "aquila", title: `${s.name} EHR & Billing`, subtitle: s.intro });
}
