import type { MetadataRoute } from "next";
import { PRODUCT_LINKS } from "@/content/products";
import { RCM_PATH, SERVICE_PAGES } from "@/content/services";
import { SITE_URL } from "@/lib/seo";

/** /sitemap.xml — every indexable page, with the money pages weighted highest. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/products/aquila-ehr", 0.95, "weekly"),
    entry(RCM_PATH, 0.9),
    entry("/services", 0.85),
    ...SERVICE_PAGES.map((p) => entry(`/services/${p.slug}`, 0.8)),
    ...PRODUCT_LINKS.filter((l) => l.key !== "aquila").map((l) => entry(l.href, 0.75)),
    entry("/about", 0.6),
    entry("/contact", 0.7),
    entry("/privacy-policy", 0.2, "yearly"),
    entry("/terms-conditions", 0.2, "yearly"),
  ];
}
