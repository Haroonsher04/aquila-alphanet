import type { MetadataRoute } from "next";
import { PRODUCT_LINKS } from "@/content/products";
import { COMPETITORS, compareHref } from "@/content/compare";
import { RCM_HREF } from "@/content/home";
import { BILLING_SERVICES, billingServiceHref } from "@/content/billing-services";
import { SPECIALTIES, specialtyHref } from "@/content/specialties";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    ...PRODUCT_LINKS.map((l) => page(l.href, l.key === "aquila" ? 0.9 : 0.7)),
    page("/specialties", 0.8),
    ...SPECIALTIES.map((s) => page(specialtyHref(s), 0.8)),
    page(RCM_HREF, 0.8),
    ...BILLING_SERVICES.map((b) => page(billingServiceHref(b), 0.8)),
    page("/integrations", 0.8),
    ...COMPETITORS.map((c) => page(compareHref(c), 0.7)),
    page("/pricing", 0.8),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/channel-partners", 0.5),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-conditions", 0.2, "yearly"),
  ];
}
