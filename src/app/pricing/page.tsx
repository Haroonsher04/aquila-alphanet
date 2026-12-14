import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, H2, Section, anBtnBlue, anBtnWhite } from "@/components/an";
import { JsonLd } from "@/components/JsonLd";
import { RCM_HREF, SERVICES, serviceHref } from "@/content/home";
import { ADD_ONS, BUNDLE, CUSTOM_PLANS, PLANS, RCM_TIERS, SERVICES_FEES, type Plan } from "@/content/pricing";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pricing | Aquila EHR/PMS & RCM Services | AlphaNets Solutions",
  description:
    "Aquila EHR/PMS pricing from $150 per provider a month; EHR + PM with AI for $500. Or get EHR + PM at no software cost with our RCM services from 1.99% of collections.",
  path: "/pricing",
});

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[3px] flex-none text-an-cyan">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Price({ value }: { value: number }) {
  return (
    <div className="mt-4 flex items-end gap-1.5">
      <span className="font-display text-[44px] leading-none font-extrabold text-an-navy">${value}</span>
      <span className="pb-1 text-[14px] leading-tight text-an-slate">
        /month
        <br />
        per provider
      </span>
    </div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className="an-card flex flex-col !rounded-[20px] p-6">
      <h3 className="m-0 font-display text-[22px] font-extrabold text-an-navy">{plan.name}</h3>
      <p className="mt-1.5 mb-0 text-[14.5px] text-an-slate">{plan.summary}</p>
      <Price value={plan.price} />
      <div className="mt-5 border-t border-an-line pt-4">
        {plan.includesAll && <div className="mb-2 text-[14px] font-bold text-an-blue">{plan.includesAll}</div>}
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2 text-[14.5px] leading-[1.5] text-an-slate">
              <Check />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      {plan.addOns && (
        <div className="mt-auto pt-5">
          <div className="rounded-[12px] border border-an-line bg-an-ice p-3.5">
            <div className="text-[12px] font-bold tracking-[.12em] text-an-blue uppercase">Add-ons</div>
            <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0 text-[13.5px] leading-[1.45] text-an-slate">
              {plan.addOns.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function FeeTable({ title, rows }: { title: string; rows: { name: string; price: string }[] }) {
  return (
    <div className="an-card !rounded-[20px] p-6">
      <h3 className="m-0 font-display text-[20px] font-extrabold text-an-navy">{title}</h3>
      <dl className="m-0 mt-4">
        {rows.map((r) => (
          <div key={r.name} className="flex items-baseline justify-between gap-4 border-b border-an-line py-2.5 last:border-b-0">
            <dt className="text-[15px] text-an-slate">{r.name}</dt>
            <dd className="m-0 text-right text-[15px] font-bold whitespace-nowrap text-an-navy">{r.price}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function PricingPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />

      <Section className="!pb-6 text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h1 className="mx-auto mt-3 mb-0 max-w-[22ch] font-display text-[clamp(34px,5vw,58px)] leading-[1.08] font-extrabold tracking-[-.02em] text-an-navy">
          Simple pricing for EHR, PM and RCM
        </h1>
        <p className="mx-auto mt-4 mb-0 max-w-[62ch] text-[17px] leading-[1.65] text-an-slate">
          Pay per provider for Aquila EHR/PMS, or partner with us for Revenue Cycle Management and get the EHR + PM
          platform at no software subscription cost.
        </p>
      </Section>

      <Section id="ehr-pm-pricing" className="!pt-10">
        <div className="flex flex-col gap-3">
          <Eyebrow>Aquila EHR/PMS</Eyebrow>
          <H2 className="text-an-navy">HealthCare Software Solutions (EHR/PM) Pricing Structure</H2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>

        <div className="an-card mt-5 grid items-center gap-6 !rounded-[20px] border-2 !border-an-blue p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="m-0 font-display text-[26px] font-extrabold text-an-navy">{BUNDLE.name}</h3>
              <span className="rounded-full bg-an-blue px-3 py-1 text-[12px] font-bold text-white">Best value</span>
            </div>
            <p className="mt-2 mb-0 text-[16px] text-an-slate">{BUNDLE.summary}</p>
            <p className="mt-2 mb-0 text-[15px] font-semibold text-an-cyan">{BUNDLE.features[0]}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Price value={BUNDLE.price} />
            <Link href="/contact" className={anBtnBlue}>
              Request a Demo
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <FeeTable title="Add-ons" rows={ADD_ONS} />
          <FeeTable title="Setup & Services" rows={SERVICES_FEES} />
        </div>
        <p className="mt-4 mb-0 text-[13.5px] text-an-slate">
          Billed monthly per provider by ACH or credit card. Prices exclude applicable taxes.
        </p>
      </Section>

      <Section id="rcm-pricing" tone="ice">
        <div className="flex flex-col gap-3">
          <Eyebrow>Revenue Cycle Management</Eyebrow>
          <H2 className="text-an-navy">End-To-End Revenue Cycle Management Solution Pricing Structure</H2>
        </div>

        <div className="an-card mt-8 !rounded-[20px] border-2 !border-an-cyan p-6 sm:p-8">
          <h3 className="m-0 font-display text-[24px] font-extrabold text-an-navy">EHR + PM at No Software Subscription Cost</h3>
          <p className="mt-2 mb-0 max-w-[70ch] text-[16px] leading-[1.65] text-an-slate">
            Organizations that select our RCM services can receive the EHR + PM platform at no software subscription
            cost, subject to the applicable RCM agreement.
          </p>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {RCM_TIERS.map((t) => (
            <div key={t.level} className="an-card flex flex-col !rounded-[20px] p-6">
              <div className="text-[13px] font-bold tracking-[.12em] text-an-blue uppercase">{t.level}</div>
              <div className="mt-3 font-display text-[44px] leading-none font-extrabold text-an-navy">{t.fee}</div>
              <div className="mt-1 text-[14px] text-an-slate">RCM fee</div>
              <div className="mt-5 border-t border-an-line pt-4 text-[14px] text-an-slate">
                Monthly collections
                <div className="mt-1 text-[17px] font-bold text-an-navy">{t.collections}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className={anBtnBlue}>
            Talk to Our RCM Team
          </Link>
          <Link href={RCM_HREF} className={anBtnWhite}>
            See Our RCM Services
          </Link>
        </div>
      </Section>

      <Section id="custom-pricing">
        <div className="flex flex-col gap-3">
          <Eyebrow>Partners & Billing Companies</Eyebrow>
          <H2 className="text-an-navy">Custom Pricing Based on Your Needs</H2>
          <p className="m-0 max-w-[70ch] text-[16px] leading-[1.65] text-an-slate">
            Working with Aquila EHR/PMS as a partner or serving many practices? We put together a pricing plan around the
            services you need.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CUSTOM_PLANS.map((c) => (
            <div key={c.name} className="an-card flex flex-col !rounded-[20px] p-6 sm:p-7">
              <h3 className="m-0 font-display text-[22px] font-extrabold text-an-navy">{c.name}</h3>
              <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-an-slate">{c.summary}</p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-[14.5px] leading-[1.5] text-an-slate">
                    <Check />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <div className="mb-4 font-display text-[24px] font-extrabold text-an-navy">Custom pricing</div>
                <div className="flex flex-wrap gap-3">
                  <Link href={c.cta.href} className={anBtnBlue}>
                    {c.cta.label}
                  </Link>
                  {c.more && (
                    <Link href={c.more.href} className={anBtnWhite}>
                      {c.more.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="software-services-pricing" tone="ice">
        <div className="flex flex-col gap-3">
          <Eyebrow>Software Services</Eyebrow>
          <H2 className="text-an-navy">Software Development Services Pricing</H2>
        </div>

        <div className="an-card mt-8 grid gap-8 !rounded-[20px] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="font-display text-[28px] leading-tight font-extrabold text-an-navy">
              Priced on your project scope and requirements
            </div>
            <p className="mt-3 mb-0 text-[16px] leading-[1.65] text-an-slate">
              Every software project is different, so we price each one on what it needs: features, integrations,
              platforms, timeline and ongoing support. Tell us about your project and we will send a written scope and
              quote.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/#estimate" className={anBtnBlue}>
                Get a Project Estimate
              </Link>
              <Link href="/contact" className={anBtnWhite}>
                Contact Us
              </Link>
            </div>
          </div>
          <div>
            <div className="text-[12px] font-bold tracking-[.12em] text-an-blue uppercase">Services</div>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
              {SERVICES.filter((x) => x.group === "Software Services").map((x) => (
                <li key={x.title}>
                  <a href={serviceHref(x.title)} className="flex gap-2 text-[14.5px] leading-[1.5] text-an-slate hover:text-an-blue">
                    <Check />
                    <span>{x.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
