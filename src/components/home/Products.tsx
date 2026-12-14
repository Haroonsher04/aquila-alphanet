import Image from "next/image";
import Link from "next/link";
import { Eyebrow, H2, Section } from "@/components/an";
import { HOME_PRODUCTS } from "@/content/home";
import { PRODUCT_INK, PRODUCT_LINKS } from "@/content/products";

const AQUILA_MODULES = [
  { t: "EHR", d: "SOAP notes, templates, e-prescribing" },
  { t: "Practice Management", d: "Scheduling, eligibility, claims" },
  { t: "Patient Portal", d: "Records, intake, telehealth" },
  { t: "AI & Automation", d: "AI Scribe, workflow automation" },
];

const inkFor = (href: string) => {
  const l = PRODUCT_LINKS.find((x) => x.href === href)!;
  return PRODUCT_INK[l.key];
};

/** Aquila keeps its claim-form red so the flagship reads as its own brand; the rest wear AlphaNet cards. */
export function Products() {
  return (
    <Section id="products">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <Eyebrow>Our Products</Eyebrow>
          <H2>Platforms we build, own and run.</H2>
        </div>
        <p className="m-0 max-w-[44ch] text-[16px] leading-[1.65] text-an-slate">
          Four in-house products spanning clinical care, practice operations, credentialing, team workflow and business operations.
        </p>
      </div>

      <Link
        href="/products/aquila-ehr"
        className="group mt-10 grid gap-8 rounded-[24px] border-[1.5px] border-[#e0414d]/70 bg-[#e0414d]/[.08] p-7 text-an-navy shadow-[0_0_40px_rgba(224,65,77,.18)] transition-transform hover:-translate-y-1 sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center"
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-[6px] bg-[#c42b37] px-2.5 py-1 text-[12px] font-bold text-white">Flagship</span>
            <span className="text-[13px] font-bold text-[#ff8a94]">EHR · PMS · RCM · AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Image src="/brand/aquila-mark.png" alt="" width={480} height={444} className="h-[clamp(52px,5vw,72px)] w-auto flex-none" />
            <h3 className="m-0 font-sans text-[clamp(30px,3.6vw,42px)] leading-none font-black text-[#ff6b77]">Aquila EHR/PMS</h3>
          </div>
          <p className="m-0 max-w-[56ch] text-[17px] leading-[1.6] text-an-slate">
            A comprehensive healthcare technology platform designed to help medical practices manage clinical care,
            administrative workflows, patient engagement, billing, and revenue cycle operations through a single
            integrated solution.
          </p>
          <span className="text-[16px] font-bold text-[#ff8a94] underline-offset-4 group-hover:underline">Explore Aquila EHR/PMS →</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {AQUILA_MODULES.map((m) => (
            <div key={m.t} className="rounded-[14px] border border-[#e0414d]/30 bg-an-surface p-4">
              <div className="font-bold">{m.t}</div>
              <div className="mt-1 text-[14px] leading-[1.45] text-an-slate">{m.d}</div>
            </div>
          ))}
        </div>
      </Link>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {HOME_PRODUCTS.map((p) => {
          const ink = inkFor(p.href);
          return (
            <Link
              key={p.name}
              href={p.href}
              className="an-card group flex flex-col gap-3 p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 place-items-center rounded-[10px] font-display text-[15px] font-extrabold text-white shadow-[3px_3px_0_var(--color-an-deep)]"
                  style={{ background: ink.ink }}
                >
                  {p.name.charAt(0)}
                </span>
                <span className="text-[12px] font-semibold text-an-slate">Product</span>
              </div>
              <h3 className="m-0 font-display text-[18px] leading-[1.3] font-bold text-an-navy">{p.name}</h3>
              <p className="m-0 text-[14.5px] leading-[1.55] text-an-slate">{p.tag}</p>
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {p.mods.map((m) => (
                  <li key={m} className="rounded-full bg-an-chip px-2.5 py-1 text-[12.5px] text-an-ink">
                    {m}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-2 text-[14.5px] font-semibold text-an-blue underline-offset-4 group-hover:underline">
                View product →
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
