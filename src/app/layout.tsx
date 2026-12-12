import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/JsonLd";
import { ThemeShell } from "@/components/ThemeShell";
import { BRAND, SITE_URL, organizationJsonLd, pageMeta, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "AlphaNets Solutions | Custom Software & Healthcare IT Company",
    description:
      "AlphaNets Solutions builds custom software, web & mobile apps, cloud, AI automation and healthcare platforms for businesses worldwide. 11+ years, 50+ apps delivered.",
    path: "/",
  }),
  applicationName: BRAND,
  verification: { google: "YFsVu9tCCn9SpGosVz3YpzgXom-olwgsDoiHSpI03eg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#04070f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${plex.variable} ${inter.variable} ${montserrat.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <ThemeShell>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeShell>
      </body>
    </html>
  );
}
