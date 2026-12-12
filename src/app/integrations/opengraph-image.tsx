import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Aquila EHR/PMS integrations";

export default function Image() {
  return ogImage({
    theme: "aquila",
    title: "Integrations",
    subtitle: "Office Ally, Waystar, Stedi and Apex EDI clearinghouses, MDToolbox EPCS, Humble Fax, Sully AI and Stripe.",
  });
}
