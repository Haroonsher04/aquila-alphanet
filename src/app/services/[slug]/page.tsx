import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CUBES, Cube, Eyebrow, H2, Section, Wrap, anBtnBlue, anBtnWhite } from "@/components/an";
import { JsonLd } from "@/components/JsonLd";
import { RCM_PATH, SERVICE_PAGES, servicePageBySlug } from "@/content/services";
import { GLOBAL_MARKETS, breadcrumbJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = servicePageBySlug((await params).slug);
  if (!page) return {};
  return pageMeta({
    title: page.seoTitle,
    description: page.description,
    path: `/services/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const page = servicePageBySlug((await params).slug);
  if (!page) notFound();
  const { service: s } = page;
  const path = `/services/${page.slug}`;
  const idx = SERVICE_PAGES.indexOf(page);
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <main>
      <JsonLd
        data={[
          serviceJsonLd({
            name: page.h1,
            description: page.description,
            path,
            serviceType: page.serviceType,
            areaServed: GLOBAL_MARKETS,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.title, path },
          ]),
        ]}
      />

      <section className="border-b border-[#e1eaf8] bg-an-ice">
        <Wrap className="grid items-center gap-10 pt-8 pb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-an-slate">
              <Link href="/" className="hover:text-an-blue">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/services" className="hover:text-an-blue">
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-an-blue">{s.title}</span>
            </nav>
            <Eyebrow>AlphaNet Solutions · Services</Eyebrow>
            <h1 className="m-0 font-display text-[clamp(34px,4.6vw,52px)] leading-[1.08] font-extrabold tracking-[-.02em] text-an-navy">
              {page.h1}
            </h1>
            <p className="m-0 max-w-[62ch] text-[18px] leading-[1.65] text-an-slate">{s.body[0]}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/#estimate" className={anBtnBlue}>
                Launch Your Project
              </Link>
              <Link href="/contact" className={anBtnWhite}>
                Contact Us
              </Link>
            </div>
          </div>
          <div className="an-card flex flex-col gap-4 !rounded-[24px] p-7 shadow-[0_12px_0_var(--color-an-ledge),0_40px_60px_-30px_rgba(10,79,214,.4)] lg:[transform:perspective(1400px)_rotateY(-6deg)]">
            <div className="flex items-center gap-3">
              <Cube {...CUBES[idx % CUBES.length]} />
              <span className="text-[12px] font-bold tracking-[.14em] text-an-cyan-ink uppercase">What&apos;s included</span>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {s.chips.map((c) => (
                <li key={c} className="flex items-center gap-3 text-[16px] font-semibold text-an-navy">
                  <span aria-hidden="true" className="grid h-6 w-6 flex-none place-items-center rounded-[7px] bg-an-blue text-[13px] text-white">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      {s.body.length > 1 && (
        <Section className="!pb-6">
          <div className="grid gap-5 md:grid-cols-2">
            {s.body.slice(1).map((para) => (
              <p key={para} className="an-card m-0 p-7 text-[16.5px] leading-[1.7] text-an-slate">
                {para}
              </p>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-3">
            <Eyebrow>Worldwide delivery</Eyebrow>
            <H2>One team, wherever your business is.</H2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="m-0 text-[16.5px] leading-[1.7] text-an-slate">
              AlphaNet Solutions — HASH LLC is a US company with 11+ years of experience in the software and IT industry.
              We work remotely with businesses around the world, with planning, sprint demos and support arranged around
              your time zone.
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {GLOBAL_MARKETS.map((m) => (
                <li key={m} className="rounded-full border border-an-line bg-an-ice px-3.5 py-1.5 text-[14px] font-semibold text-an-ink">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="ice">
        <Eyebrow>More services</Eyebrow>
        <H2 className="mt-3">From concept to deployment.</H2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="an-card group flex flex-col gap-2 p-6 transition-transform hover:-translate-y-1">
              <span className="font-display text-[17px] font-bold text-an-navy">{o.service.title}</span>
              <span className="text-[14px] leading-[1.55] text-an-slate">{o.description}</span>
              <span className="mt-auto pt-2 text-[14.5px] font-semibold text-an-blue underline-offset-4 group-hover:underline">Learn more →</span>
            </Link>
          ))}
          <Link href={RCM_PATH} className="an-card group flex flex-col gap-2 p-6 transition-transform hover:-translate-y-1">
            <span className="font-display text-[17px] font-bold text-an-navy">End-to-End Revenue Cycle Management (RCM)</span>
            <span className="text-[14px] leading-[1.55] text-an-slate">Medical billing and RCM services for US healthcare practices.</span>
            <span className="mt-auto pt-2 text-[14.5px] font-semibold text-an-blue underline-offset-4 group-hover:underline">Learn more →</span>
          </Link>
        </div>
      </Section>

      <section className="bg-white">
        <Wrap className="py-20">
          <div className="grid gap-6 rounded-[28px] bg-an-blue p-8 text-white shadow-[0_14px_0_var(--color-an-navy)] sm:p-12 lg:grid-cols-[minmax(0,8fr)_auto] lg:items-center">
            <div>
              <h2 className="m-0 font-display text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-extrabold">Get Started Today!</h2>
              <p className="mt-3 mb-0 max-w-[56ch] text-[17px] leading-[1.6] text-[#dcebff]">
                Ready to take your business to the next level? Contact us today to discuss how AlphaNet Solutions can help
                you achieve your goals.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[14px] bg-white px-8 py-4 text-[16px] font-bold text-an-navy shadow-[0_6px_0_var(--color-an-cyan)] focus-visible:outline-white"
            >
              Contact Us
            </Link>
          </div>
        </Wrap>
      </section>
    </main>
  );
}
