import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Aquila EHR/PMS and RCM pricing";

export default function Image() {
  return ogImage({
    theme: "alphanet",
    title: "Aquila EHR/PMS & RCM Pricing",
    subtitle: "EHR or PM from $150 per provider a month. EHR + PM free with RCM from 1.99% of collections.",
  });
}
