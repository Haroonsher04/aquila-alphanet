import Link from "next/link";
import { CUBES, Cube, Eyebrow, Wrap, anBtnBlue } from "@/components/an";
import { JsonLd } from "@/components/JsonLd";
import { RCM_PATH, SERVICE_PAGES } from "@/content/services";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Development Services — Custom, Healthcare, Cloud & AI",
  description:
    "AlphaNet Solutions delivers custom software, web and mobile apps, healthcare software and EHR development, cloud and DevOps, API integration and AI automation for clients worldwide.",
  path: "/services",
  keywords: ["software development services", "software development company", "IT services company", "offshore software development", "healthcare software development"],
});

export default function ServicesIndex() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="border-b border-[#e1eaf8] bg-an-ice">
        <Wrap className="flex flex-col gap-5 pt-14 pb-16">
          <Eyebrow>Our Services</Eyebrow>
          <h1 className="m-0 max-w-[22ch] font-display text-[clamp(34px,4.6vw,54px)] leading-[1.08] font-extrabold tracking-[-.02em] text-an-navy">
            Software development services, from concept to deployment.
          </h1>
          <p className="m-0 max-w-[66ch] text-[18px] leading-[1.65] text-an-slate">
            From concept to deployment, AlphaNet Solutions — HASH LLC delivers end-to-end software, healthcare technology,
            cloud, and digital transformation services designed to help businesses build, modernize, and scale.
          </p>
          <div>
            <Link href="/#estimate" className={anBtnBlue}>
              Launch Your Project
            </Link>
          </div>
        </Wrap>
      </section>
      <section className="bg-white">
        <Wrap className="grid gap-5 py-20 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PAGES.map((p, i) => (
            <Link key={p.slug} href={`/services/${p.slug}`} className="an-card group flex flex-col gap-3 p-7 transition-transform hover:-translate-y-1">
              <Cube {...CUBES[i % CUBES.length]} />
              <h2 className="m-0 font-display text-[19px] leading-[1.3] font-bold text-an-navy">{p.service.title}</h2>
              <p className="m-0 text-[15px] leading-[1.6] text-an-slate">{p.description}</p>
              <span className="mt-auto pt-2 text-[15px] font-semibold text-an-blue underline-offset-4 group-hover:underline">Learn more →</span>
            </Link>
          ))}
          <Link href={RCM_PATH} className="an-card group flex flex-col gap-3 p-7 transition-transform hover:-translate-y-1">
            <Cube {...CUBES[1]} />
            <h2 className="m-0 font-display text-[19px] leading-[1.3] font-bold text-an-navy">End-to-End Revenue Cycle Management (RCM)</h2>
            <p className="m-0 text-[15px] leading-[1.6] text-an-slate">
              Medical billing and revenue cycle management services for US healthcare practices — billing, coding, claims,
              ERA, denials, AR and credentialing.
            </p>
            <span className="mt-auto pt-2 text-[15px] font-semibold text-an-blue underline-offset-4 group-hover:underline">Learn more →</span>
          </Link>
        </Wrap>
      </section>
    </main>
  );
}
