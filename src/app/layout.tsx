import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeShell } from "@/components/ThemeShell";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "AlphaNet Solutions — Software & Healthcare Technology",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#04070f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${plex.variable} ${inter.variable} ${montserrat.variable}`}>
      <body>
        <ThemeShell>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeShell>
      </body>
    </html>
  );
}
