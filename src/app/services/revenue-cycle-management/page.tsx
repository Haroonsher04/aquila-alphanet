import type { Metadata } from "next";
import Link from "next/link";
import { Box, Heading, Part, Ruled, btnInk, btnOutline } from "@/components/form";
import { JsonLd } from "@/components/JsonLd";
import { Rcm } from "@/components/home/Rcm";
import { RCM_HREF } from "@/content/home";
import { BILLING_SERVICES, billingServiceHref } from "@/content/billing-services";
import { LEGAL_NAME, SITE_URL, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Medical Billing Services & RCM Company | AlphaNets Solutions",
  description:
    "Outsourced medical billing services for US practices, small to large: coding, claims, payment posting, denials and A/R follow-up. From 1.99% of collections.",
  path: RCM_HREF,
});

const FAQS: { q: string; a: string }[] = [
  {
    q: "What do your medical billing services include?",
    a: "Our team handles the full revenue cycle: insurance eligibility verification, medical coding, claim scrubbing and submission, payment posting, denial management, A/R follow-up and patient statements, with regular reporting.",
  },
  {
    q: "How much does it cost to outsource medical billing?",
    a: "We charge a percentage of monthly collections: 3.99% up to $49,999, 2.99% from $50,000 to $99,999 and 1.99% from $100,000. Aquila EHR + PM is included at no software cost with our RCM services.",
  },
  {
    q: "Do you offer medical billing services for small practices?",
    a: "Yes. We work with solo providers and small practices as well as multi-provider groups, and our pricing tiers start with practices collecting under $50,000 a month.",
  },
  {
    q: "Which specialties do you provide billing services for?",
    a: "We bill for mental and behavioral health, psychiatry, ABA therapy, DME, chiropractic, home health and hospice, dental, physical and occupational therapy, urgent care, wound care, family and internal medicine, podiatry, neurology, pain management, dermatology, ASC and anesthesia, ambulance and EMS, cardiology, and lab and pathology.",
  },
  {
    q: "Do you offer credentialing along with billing?",
    a: "Yes. Our team handles provider credentialing and payer enrollment, and our Credentialing Management System tracks every application and expiry date.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Medical Billing Services & End-to-End Revenue Cycle Management (RCM)",
  serviceType: "Outsourced medical billing and revenue cycle management",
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
      <JsonLd data={faqJsonLd} />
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
                Medical Billing &amp; RCM Services
              </h1>
            </Box>
            <Box caption="Overview" className="flex flex-col justify-end lg:col-span-5">
              <p className="mt-3 mb-0 max-w-[52ch] text-[clamp(16px,1.4vw,19px)] leading-[1.65] text-graphite">
                We are an outsourced medical billing company for US healthcare practices, from small practices to
                multi-provider groups. Our end-to-end Revenue Cycle Management services cover the complete financial
                lifecycle—from patient registration and insurance verification to claim submission, payment posting,
                denial management, and accounts receivable follow-up.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact" className={`${btnInk} !bg-form hover:!brightness-110`}>
                  Talk to Our RCM Team
                </Link>
                <Link href="/pricing" className={btnOutline}>
                  See RCM Pricing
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

      <Part label="Specialty billing" className="claim pb-16">
        <Heading as="h2">Specialty billing services</Heading>
        <nav aria-label="Specialty billing services" className="mt-6 flex flex-wrap gap-2">
          {BILLING_SERVICES.map((b) => (
            <Link key={b.slug} href={billingServiceHref(b)} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
              {b.name}
            </Link>
          ))}
        </nav>
      </Part>

      <Part label="FAQ" className="claim pb-16">
        <Heading as="h2">Medical billing services: frequently asked questions</Heading>
        <div className="mt-6 space-y-5">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="m-0 text-[18px] font-extrabold text-ink">{f.q}</h3>
              <p className="mt-2 mb-0 max-w-[80ch] text-[15px] leading-[1.65] text-graphite">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 mb-0 text-[15px] text-graphite">
          See all{" "}
          <Link href="/specialties" className="font-semibold text-form underline-offset-4 hover:underline">
            specialties we support
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-form underline-offset-4 hover:underline">
            talk to our billing team
          </Link>
          .
        </p>
      </Part>
    </main>
  );
}
