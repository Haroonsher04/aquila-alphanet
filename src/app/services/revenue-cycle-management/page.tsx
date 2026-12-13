import type { Metadata } from "next";
import Link from "next/link";
import { Box, Ruled, btnInk, btnOutline } from "@/components/form";
import { JsonLd } from "@/components/JsonLd";
import { Rcm } from "@/components/home/Rcm";
import { RCM_HREF } from "@/content/home";
import { LEGAL_NAME, SITE_URL, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Medical Billing & RCM Services | AlphaNets Solutions",
  description:
    "End-to-end RCM services for healthcare practices: eligibility, coding, claim submission (837P/837I), payment posting (835 ERA), denial management and A/R follow-up.",
  path: RCM_HREF,
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "End-to-End Revenue Cycle Management (RCM)",
  serviceType: "Medical billing and revenue cycle management",
  provider: { "@type": "Organization", name: LEGAL_NAME, url: SITE_URL },
  areaServed: "US",
  url: `${SITE_URL}${RCM_HREF}`,
};

export default function RcmPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Revenue Cycle Management", path: RCM_HREF },
        ])}
      />
      <JsonLd data={serviceJsonLd} />
      <section className="claim px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2 pb-3 text-[13px]">
            <Link href="/#services" className="underline-offset-4 hover:underline">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold">HealthCare Services</span>
          </nav>
          <Ruled className="border-t-2 lg:grid-cols-12">
            <Box caption="HealthCare Services" className="bg-form-tint lg:col-span-7">
              <h1 className="m-0 mt-3 max-w-[16ch] text-[clamp(38px,5.6vw,84px)] leading-[.92] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Revenue Cycle Management (RCM) Services
              </h1>
            </Box>
            <Box caption="Overview" className="flex flex-col justify-end lg:col-span-5">
              <p className="mt-3 mb-0 max-w-[52ch] text-[clamp(16px,1.4vw,19px)] leading-[1.65] text-graphite">
                We provide comprehensive Revenue Cycle Management services designed to optimize the complete financial
                lifecycle of healthcare organizations—from patient registration and insurance verification to claim
                submission, payment posting, denial management, and accounts receivable follow-up.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact" className={`${btnInk} !bg-form hover:!brightness-110`}>
                  Talk to Our RCM Team
                </Link>
                <Link href="/specialties" className={btnOutline}>
                  Specialties We Support
                </Link>
              </div>
            </Box>
          </Ruled>
        </div>
      </section>

      <Rcm title="Our RCM Services Include" showIntro={false} />

      <section className="claim px-gutter py-16">
        <div className="sheet lg:px-14">
          <Ruled className="border-t-2 md:grid-cols-2">
            <Box caption="Software">
              <h2 className="m-0 mt-2 text-[22px] font-extrabold text-ink stretch-head">Need billing software too?</h2>
              <p className="mt-3 mb-0 text-[15px] leading-[1.65] text-graphite">
                Aquila EHR/PMS brings EHR, practice management and billing together: claims, clearinghouse
                connections, ERA posting, denial tracking and patient statements in one platform.
              </p>
              <Link href="/products/aquila-ehr" className="mt-4 inline-block text-[15px] font-bold text-form underline-offset-4 hover:underline">
                Explore Aquila EHR/PMS →
              </Link>
            </Box>
            <Box caption="Credentialing">
              <h2 className="m-0 mt-2 text-[22px] font-extrabold text-ink stretch-head">Credentialing & enrollment</h2>
              <p className="mt-3 mb-0 text-[15px] leading-[1.65] text-graphite">
                Keep provider credentials and payer enrollment on track with our Credentialing Management System, so
                claims are not held up by enrollment gaps.
              </p>
              <Link href="/products/credentialing" className="mt-4 inline-block text-[15px] font-bold text-form underline-offset-4 hover:underline">
                Credentialing Management System →
              </Link>
            </Box>
          </Ruled>
        </div>
      </section>
    </main>
  );
}
