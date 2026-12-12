import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "AlphaNets Solutions – custom software and healthcare IT company";

export default function Image() {
  return ogImage({
    theme: "alphanet",
    title: "Custom Software & Healthcare IT",
    subtitle: "Web & mobile apps, cloud & DevOps, AI automation, EHR/PM platforms and RCM for businesses worldwide.",
  });
}
