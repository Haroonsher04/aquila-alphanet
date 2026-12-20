import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Heading, Part, Ruled, btnInk, btnOutline } from "@/components/form";
import { JsonLd } from "@/components/JsonLd";
import { BILLING_SERVICES, billingServiceBySlug, billingServiceHref } from "@/content/billing-services";
import { RCM_HREF } from "@/content/home";
import { RCM_TIERS } from "@/content/pricing";
import { lowerName } from "@/lib/text";
import { LEGAL_NAME, SITE_URL, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BILLING_SERVICES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = billingServiceBySlug((await params).slug);
  if (!b) return {};
  return pageMeta({
    title: b.seoTitle.length <= 40 ? `${b.seoTitle} | AlphaNets Solutions` : b.seoTitle,
    description: b.description,
    path: billingServiceHref(b),
  });
}

const STEPS = [
  "Eligibility & benefits verification",
  "Coding and claim scrubbing",
  "Claim submission",
  "Payment posting (ERA/EOB)",
  "Denial management & appeals",
  "A/R follow-up & reporting",
];

export default async function BillingServicePage({ params }: Props) {
  const b = billingServiceBySlug((await params).slug);
  if (!b) notFound();
  const href = billingServiceHref(b);
  const others = BILLING_SERVICES.filter((x) => x.slug !== b.slug);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${b.name} Services`,
    serviceType: b.name,
    provider: { "@type": "Organization", name: LEGAL_NAME, url: SITE_URL },
    areaServed: "US",
    url: `${SITE_URL}${href}`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: b.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <main className="claim">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Medical Billing Services", path: RCM_HREF },
          { name: b.name, path: href },
        ])}
      />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2 pb-3 text-[13px]">
            <Link href={RCM_HREF} className="underline-offset-4 hover:underline">
              Medical Billing Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold">{b.name}</span>
          </nav>
          <Ruled className="border-t-2 lg:grid-cols-12">
            <Box caption="HealthCare Services" className="bg-form-tint lg:col-span-7">
              <h1 className="m-0 mt-3 max-w-[16ch] text-[clamp(38px,5.6vw,84px)] leading-[.92] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                {b.name} Services
              </h1>
            </Box>
            <Box caption="Overview" className="flex flex-col justify-end lg:col-span-5">
              <p className="mt-3 mb-0 max-w-[52ch] text-[clamp(16px,1.4vw,19px)] leading-[1.65] text-graphite">{b.intro}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact" className={`${btnInk} !bg-form hover:!brightness-110`}>
                  Talk to Our Billing Team
                </Link>
                <Link href="/pricing" className={btnOutline}>
                  See Pricing
                </Link>
              </div>
            </Box>
          </Ruled>
        </div>
      </section>

      <Part label={b.name} className="pb-16">
        <Heading as="h2">What our {lowerName(b.name)} team handles</Heading>
        <Ruled className="mt-6 md:grid-cols-12">
          <Box caption="Services" className="md:col-span-8">
            <ul className="mt-3 mb-0 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-graphite">
              {b.handles.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Box>
          <Box caption="Who we work with" className="md:col-span-4">
            <ul className="mt-3 mb-0 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-graphite">
              {b.whoFor.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Box>
        </Ruled>
      </Part>

      <Part label="Process" className="pb-16">
        <Heading as="h2">End-to-end billing, start to finish</Heading>
        <ol className="mt-6 mb-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((x, i) => (
            <li key={x} className="flex items-center gap-3 border border-form/30 px-4 py-3 text-[15px] font-semibold text-ink">
              <span className="text-form">{String(i + 1).padStart(2, "0")}</span>
              {x}
            </li>
          ))}
        </ol>
      </Part>

      <Part label="Pricing" className="pb-16">
        <Heading as="h2">{b.name} pricing</Heading>
        <p className="mt-4 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
          A percentage of your monthly collections, so we are paid when you are paid:
        </p>
        <ul className="mt-3 mb-0 list-disc space-y-1 pl-5 text-[15px] leading-[1.6] text-graphite">
          {RCM_TIERS.map((t) => (
            <li key={t.level}>
              {t.collections} a month: <strong className="text-ink">{t.fee}</strong>
            </li>
          ))}
        </ul>
        <Link href="/pricing" className="mt-4 inline-block text-[15px] font-bold text-form underline-offset-4 hover:underline">
          See full pricing →
        </Link>
      </Part>

      <Part label="FAQ" className="pb-16">
        <Heading as="h2">Frequently asked questions</Heading>
        <div className="mt-6 space-y-5">
          {b.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="m-0 text-[18px] font-extrabold text-ink">{f.q}</h3>
              <p className="mt-2 mb-0 max-w-[80ch] text-[15px] leading-[1.65] text-graphite">{f.a}</p>
            </div>
          ))}
        </div>
      </Part>

      <Part label="More billing services" className="pb-16">
        <Heading as="h2">Other billing services</Heading>
        <nav aria-label="Other billing services" className="mt-5 flex flex-wrap gap-2">
          <Link href={RCM_HREF} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
            Medical Billing &amp; RCM
          </Link>
          {others.map((x) => (
            <Link key={x.slug} href={billingServiceHref(x)} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
              {x.name}
            </Link>
          ))}
        </nav>
      </Part>
    </main>
  );
}
