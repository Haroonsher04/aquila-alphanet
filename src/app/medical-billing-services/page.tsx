import Image from "next/image";
import Link from "next/link";
import { Eyebrow, H2, Section, Wrap, anBtnBlue, anBtnWhite } from "@/components/an";
import { JsonLd } from "@/components/JsonLd";
import { RCM } from "@/content/home";
import { RCM_PATH } from "@/content/services";
import { CONTACT } from "@/content/site";
import { breadcrumbJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";

/*
 * US-only landing page for the RCM / medical billing service (the Aquila track).
 * Search intent: practices, clinics and hospitals in the United States looking to
 * outsource medical billing or revenue cycle management.
 */
const DESCRIPTION =
  "End-to-end medical billing and revenue cycle management services for US practices, clinics and hospitals: eligibility, coding, claims (837P/I/D), ERA posting, denials, A/R follow-up and credentialing.";

export const metadata = pageMeta({
  title: "Medical Billing & RCM Services for US Practices",
  description: DESCRIPTION,
  path: RCM_PATH,
  keywords: [
    "medical billing services",
    "revenue cycle management services",
    "outsourced medical billing",
    "medical billing company USA",
    "RCM services for physicians",
    "denial management services",
    "medical credentialing services",
    "medical coding services",
  ],
});

const WHO = [
  { t: "Independent physician practices", d: "Solo and small-group practices that want billing handled end to end." },
  { t: "Multi-provider groups & clinics", d: "Multi-provider, multi-location organizations that need consistent claims workflows." },
  { t: "Hospitals & facilities", d: "Institutional billing on 837I with acknowledgment and remittance tracking." },
];

export default function MedicalBillingServicesPage() {
  const rows = RCM.map((r) => r.split("|") as [string, string?]);

  return (
    <main>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Medical Billing & Revenue Cycle Management Services",
            description: DESCRIPTION,
            path: RCM_PATH,
            serviceType: "Medical billing and revenue cycle management",
            areaServed: "United States",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Medical Billing & RCM Services", path: RCM_PATH },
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
              <span className="font-semibold text-an-blue">Medical Billing &amp; RCM</span>
            </nav>
            <Eyebrow>Revenue Cycle · United States</Eyebrow>
            <h1 className="m-0 font-display text-[clamp(34px,4.6vw,52px)] leading-[1.08] font-extrabold tracking-[-.02em] text-an-navy">
              Medical Billing &amp; Revenue Cycle Management Services for US Healthcare
            </h1>
            <p className="m-0 max-w-[62ch] text-[17.5px] leading-[1.65] text-an-slate">
              We provide comprehensive Revenue Cycle Management services designed to optimize the complete financial
              lifecycle of healthcare organizations—from patient registration and insurance verification to claim
              submission, payment posting, denial management, and accounts receivable follow-up.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/contact" className={anBtnBlue}>
                Talk to our RCM team
              </Link>
              <a href={CONTACT.phoneHref} className={anBtnWhite}>
                Call {CONTACT.phone}
              </a>
            </div>
          </div>
          <div className="an-card flex flex-col gap-3 !rounded-[24px] p-7 shadow-[0_12px_0_var(--color-an-ledge)]">
            <div className="text-[12px] font-bold tracking-[.14em] text-an-cyan-ink uppercase">EDI transactions we work in</div>
            {[
              ["837P · 837I · 837D", "Professional, institutional and dental claims"],
              ["999", "Batch-level acknowledgment"],
              ["277CA", "Claim-level acknowledgment"],
              ["835", "Electronic remittance advice (ERA)"],
            ].map(([c, d]) => (
              <div key={c} className="flex items-center gap-3 rounded-[12px] bg-an-ice px-4 py-3">
                <span className="flex-none rounded-[6px] bg-an-navy px-2 py-1 font-display text-[12px] font-bold text-white">{c}</span>
                <span className="text-[14.5px] text-an-navy">{d}</span>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <Section id="lifecycle" tone="navy">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28">
            <div className="text-[13px] font-semibold tracking-[.14em] text-an-cyan-soft uppercase">The full lifecycle</div>
            <H2 className="!text-[clamp(28px,3.2vw,38px)]">Our RCM Services Include</H2>
            <p className="m-0 text-[16px] leading-[1.7] text-an-mist">
              Our RCM services combine healthcare operational expertise, technology, EDI workflows, and revenue-cycle
              analytics to help practices improve collections, reduce claim delays, and maintain greater visibility into
              their financial performance.
            </p>
          </div>
          <ol className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
            {rows.map(([label, code], i) => (
              <li key={label} className="flex items-center gap-3.5 rounded-[12px] border border-[#22448c] bg-an-night px-4 py-3 shadow-[6px_6px_0_#06122f]">
                <span className="w-6 flex-none font-display text-[13px] font-extrabold text-an-cyan-soft">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[14px] leading-[1.4] font-semibold text-white">{label}</span>
                {code && (
                  <span className="flex-none rounded-[6px] bg-an-cyan-soft px-2 py-1 font-display text-[11px] font-bold text-[#04233a]">{code}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <Eyebrow>Who we work with</Eyebrow>
        <H2 className="mt-3">Built for US practices, clinics and hospitals.</H2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {WHO.map((w) => (
            <div key={w.t} className="an-card flex flex-col gap-2.5 p-7">
              <h3 className="m-0 font-display text-[19px] font-bold text-an-navy">{w.t}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-an-slate">{w.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ice">
        <Link
          href="/products/aquila-ehr"
          className="group grid gap-6 rounded-[24px] border-[1.5px] border-[#d7333f] bg-[#fdf2f2] p-7 text-[#1b2440] shadow-[0_12px_0_#f1c6ca] transition-transform hover:-translate-y-1 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:items-center"
        >
          <Image src="/brand/aquila-mark.png" alt="" width={480} height={444} className="h-20 w-auto" />
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold tracking-[.1em] text-[#c42b37] uppercase">Billing software + billing team</span>
            <span className="font-sans text-[clamp(24px,2.8vw,32px)] font-black text-[#d7333f]">Aquila EHR/PMS</span>
            <span className="max-w-[70ch] text-[16px] leading-[1.6] text-[#3b4565]">
              Our RCM team works on the same EDI standards as Aquila EHR/PMS — the cloud EHR and practice management platform
              we build and run, with electronic claims, clearinghouse integration, denial management and ERA posting built in.
            </span>
            <span className="text-[15px] font-bold text-[#c42b37] underline-offset-4 group-hover:underline">Explore Aquila EHR/PMS →</span>
          </div>
        </Link>
      </Section>

      <section className="bg-white">
        <Wrap className="py-20">
          <div className="grid gap-6 rounded-[28px] bg-an-navy p-8 text-white shadow-[0_14px_0_var(--color-an-cyan)] sm:p-12 lg:grid-cols-[minmax(0,8fr)_auto] lg:items-center">
            <div>
              <h2 className="m-0 font-display text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-extrabold">Talk to our RCM team</h2>
              <p className="mt-3 mb-0 max-w-[56ch] text-[17px] leading-[1.6] text-an-mist">
                AlphaNet Solutions — HASH LLC · {CONTACT.address} · {CONTACT.phone}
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
