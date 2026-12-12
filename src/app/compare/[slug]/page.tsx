import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Heading, Part, Ruled, btnInk, btnOutline } from "@/components/form";
import { JsonLd } from "@/components/JsonLd";
import { CHECKED, COMPETITORS, compareHref, compareSlug, competitorBySlug } from "@/content/compare";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: compareSlug(c) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = competitorBySlug((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: `Aquila EHR vs ${c.name}: Features & Pricing Compared`,
    description: c.summary,
    path: compareHref(c),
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

export default async function ComparePage({ params }: Props) {
  const c = competitorBySlug((await params).slug);
  if (!c) notFound();
  const others = COMPETITORS.filter((x) => x.id !== c.id);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <main className="claim">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Aquila EHR/PMS", path: "/products/aquila-ehr" },
          { name: `Aquila EHR vs ${c.name}`, path: compareHref(c) },
        ])}
      />
      <JsonLd data={faqJsonLd} />
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2 pb-3 text-[13px]">
            <Link href="/products/aquila-ehr" className="underline-offset-4 hover:underline">
              Aquila EHR/PMS
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold">Compare</span>
          </nav>
          <Ruled className="border-t-2">
            <Box caption="Comparison" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[18ch] text-[clamp(40px,6vw,88px)] leading-[.92] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Aquila EHR vs {c.name}
              </h1>
            </Box>
            <Box caption="Overview">
              <p className="mt-3 mb-0 max-w-[72ch] text-[clamp(16px,1.4vw,19px)] leading-[1.7] text-graphite">{c.summary}</p>
              <p className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
                Aquila EHR/PMS brings EHR, practice management, patient portal, revenue cycle and AI documentation into one
                cloud platform for US practices. Here is how it lines up with {c.name}, so you can decide what fits your
                practice.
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

      <Part label="At a glance" className="pb-16">
        <Heading as="h2">Aquila EHR/PMS vs {c.name} at a glance</Heading>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse border border-form text-left text-[15px] leading-[1.55]">
            <thead>
              <tr className="bg-form-tint text-ink">
                <th scope="col" className="w-[22%] border border-form p-3 font-extrabold"></th>
                <th scope="col" className="w-[39%] border border-form p-3 font-extrabold">Aquila EHR/PMS</th>
                <th scope="col" className="w-[39%] border border-form p-3 font-extrabold">{c.name}</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="border border-form p-3 font-bold text-ink">{r.label}</th>
                  <td className="border border-form p-3 text-graphite">{r.aquila}</td>
                  <td className="border border-form p-3 text-graphite">{r.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 mb-0 text-[13px] text-graphite">
          {c.name} details are taken from {c.name}&apos;s public website, checked {CHECKED}. Plans and prices change, so confirm
          current details with {c.name}.
        </p>
      </Part>

      <Part label={c.name} className="pb-16">
        <Heading as="h2">About {c.name}</Heading>
        <Ruled className="mt-6 md:grid-cols-2">
          <Box caption="Product">
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">What {c.name} offers</h3>
            {c.about.map((p) => (
              <p key={p} className="mt-3 mb-0 text-[15px] leading-[1.65] text-graphite">{p}</p>
            ))}
          </Box>
          <Box caption="Pricing">
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">How {c.name} is priced</h3>
            <List items={c.pricing} />
          </Box>
        </Ruled>
      </Part>

      <Part label="Which fits" className="pb-16">
        <Heading as="h2">Which one fits your practice?</Heading>
        <Ruled className="mt-6 md:grid-cols-2">
          <Box caption={c.name}>
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">{c.name} may suit you if</h3>
            <List items={c.goodFit} />
          </Box>
          <Box caption="Aquila EHR/PMS">
            <h3 className="m-0 mt-2 text-[20px] font-extrabold text-ink stretch-head">Aquila EHR/PMS may suit you if</h3>
            <List items={c.considerAquila} />
          </Box>
        </Ruled>
      </Part>

      <Part label="FAQ" className="pb-16">
        <Heading as="h2">Frequently asked questions</Heading>
        <div className="mt-6 space-y-5">
          {c.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="m-0 text-[18px] font-extrabold text-ink">{f.q}</h3>
              <p className="mt-2 mb-0 max-w-[80ch] text-[15px] leading-[1.65] text-graphite">{f.a}</p>
            </div>
          ))}
        </div>
      </Part>

      <Part label="More comparisons" className="pb-16">
        <Heading as="h2">See a demo of Aquila EHR/PMS</Heading>
        <p className="mt-4 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
          See Aquila EHR/PMS with your own specialty and workflows, and get a quote for your practice.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className={`${btnInk} !bg-form hover:!brightness-110`}>
            Request a Demo
          </Link>
        </div>
        <nav aria-label="Other comparisons" className="mt-8 flex flex-wrap gap-2">
          {others.map((x) => (
            <Link key={x.id} href={compareHref(x)} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
              Aquila EHR vs {x.name}
            </Link>
          ))}
          <Link href="/specialties" className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
            Specialties
          </Link>
          <Link href="/integrations" className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
            Integrations
          </Link>
        </nav>
        <p className="mt-8 mb-0 text-[12px] text-graphite">
          {c.name} is a trademark of its owner. AlphaNets Solutions is not affiliated with {c.name}.
        </p>
      </Part>
    </main>
  );
}
