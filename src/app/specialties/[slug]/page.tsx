import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Heading, Part, Ruled, btnInk, btnOutline } from "@/components/form";
import { JsonLd } from "@/components/JsonLd";
import { billingServiceBySlug, billingServiceHref } from "@/content/billing-services";
import { RCM_HREF } from "@/content/home";
import { SPECIALTIES, specialtyBySlug, specialtyHref, specialtySlug } from "@/content/specialties";
import { lowerName } from "@/lib/text";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: specialtySlug(s) }));
}

const clip = (t: string, n = 155) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(" ", n - 1))}…`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = specialtyBySlug((await params).slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.name} EHR & Billing Software | Aquila EHR/PMS`,
    description: clip(`Aquila EHR/PMS for ${lowerName(s.name)} practices in the US. ${s.intro}`),
    path: specialtyHref(s),
  });
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 mb-0 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-graphite">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

export default async function SpecialtyPage({ params }: Props) {
  const s = specialtyBySlug((await params).slug);
  if (!s) notFound();
  const others = SPECIALTIES.filter((x) => x.id !== s.id);
  const billingPage = s.billingSlug ? billingServiceBySlug(s.billingSlug) : undefined;
  return (
    <main className="claim">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Specialties", path: "/specialties" },
          { name: `${s.name} EHR`, path: specialtyHref(s) },
        ])}
      />
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2 pb-3 text-[13px]">
            <Link href="/specialties" className="underline-offset-4 hover:underline">
              Specialties
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold">{s.name}</span>
          </nav>
          <Ruled className="border-t-2">
            <Box caption="Aquila EHR/PMS" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[18ch] text-[clamp(40px,6vw,88px)] leading-[.92] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                {s.name} EHR &amp; Billing Software
              </h1>
            </Box>
            <Box caption="Overview">
              <p className="mt-3 mb-0 max-w-[72ch] text-[clamp(16px,1.4vw,19px)] leading-[1.7] text-graphite">{s.intro}</p>
              <p className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
                Aquila EHR/PMS is set up for {lowerName(s.name)} clinical workflows, coding rules and payer requirements,
                so providers chart faster and claims get paid the first time.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact" className={`${btnInk} !bg-form hover:!brightness-110`}>
                  Request a Demo
                </Link>
                <Link href="/products/aquila-ehr" className={btnOutline}>
                  Explore Aquila EHR/PMS
                </Link>
              </div>
            </Box>
          </Ruled>
        </div>
      </section>

      <Part label={s.name} className="pb-16">
        <Heading as="h2">How Aquila EHR/PMS supports {lowerName(s.name)}</Heading>
        <Ruled className="mt-6 md:grid-cols-2">
          <Box caption="EHR">
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">{s.name} documentation</h3>
            <List items={s.ehr} />
          </Box>
          <Box caption="Billing">
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">{s.name} billing &amp; coding</h3>
            <List items={s.billing} />
          </Box>
        </Ruled>
      </Part>

      <Part label="Billing services" className="pb-16">
        <Heading as="h2">{billingPage?.name ?? `${s.name} Billing`} services</Heading>
        <p className="mt-4 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
          Prefer to outsource? Our billing team can run your {lowerName(s.name)} billing end to end: eligibility checks, coding, claim submission, payment posting, denial management and A/R follow-up. With
          our RCM services, Aquila EHR + PM is included at no software cost.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={billingPage ? billingServiceHref(billingPage) : RCM_HREF} className={`${btnInk} !bg-form hover:!brightness-110`}>
            {billingPage ? `${billingPage.name} Services` : "Medical Billing Services"}
          </Link>
          <Link href="/pricing" className={btnOutline}>
            See Pricing
          </Link>
        </div>
      </Part>

      <Part label="More specialties" className="pb-16">
        <Heading as="h2">Other specialties</Heading>
        <nav aria-label="Other specialties" className="mt-5 flex flex-wrap gap-2">
          {others.map((x) => (
            <Link key={x.id} href={specialtyHref(x)} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
              {x.name} EHR
            </Link>
          ))}
        </nav>
        <p className="mt-6 mb-0 text-[15px] text-graphite">
          See how Aquila EHR/PMS connects to clearinghouses, e-prescribing, e-fax, AI agents and payments on the{" "}
          <Link href="/integrations" className="font-semibold text-form underline-offset-4 hover:underline">
            Integrations
          </Link>{" "}
          page.
        </p>
      </Part>
    </main>
  );
}
