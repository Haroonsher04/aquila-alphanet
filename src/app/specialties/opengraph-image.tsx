import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Aquila EHR/PMS for medical specialties";

export default function Image() {
  return ogImage({
    theme: "aquila",
    title: "Specialty EHR & Billing",
    subtitle: "Wound care, behavioral health, urgent care, podiatry, psychiatry, neurology, pain management, dermatology and more.",
  });
}
