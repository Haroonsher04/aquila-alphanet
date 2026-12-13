import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Revenue Cycle Management (RCM) services by AlphaNets Solutions";

export default function Image() {
  return ogImage({
    theme: "alphanet",
    title: "Revenue Cycle Management (RCM)",
    subtitle: "Eligibility, coding, claims, ERA posting, denials and A/R follow-up for healthcare practices.",
  });
}
