import Link from "next/link";
import { Wrap } from "@/components/an";
import { EstimateWizard } from "@/components/home/EstimateWizard";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Rcm } from "@/components/home/Rcm";
import { Services, Tracks } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { MARQUEE } from "@/content/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AlphaNet Solutions — Software Development & Healthcare Technology Company",
  absoluteTitle: true,
  description:
    "Custom software development, web & mobile apps, healthcare software & EHR/PM solutions, RCM, cloud & DevOps and AI automation. 11+ years, 50+ apps delivered, clients worldwide.",
  path: "/",
  keywords: [
    "software development company",
    "custom software development",
    "healthcare software development",
    "EHR development company",
    "offshore software development",
    "software house in Pakistan",
    "software development company USA",
  ],
});

/** Standards we work in, as a row of chips. */
function Standards() {
  return (
    <section aria-label="Interoperability" className="bg-white">
      <Wrap className="flex flex-wrap items-center gap-x-3 gap-y-2.5 py-7">
        <span className="mr-2 text-[12px] font-bold tracking-[.14em] text-an-blue uppercase">Interoperability</span>
        {MARQUEE.map((m) => (
          <span
            key={m}
            className="rounded-full border border-an-line bg-an-ice px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap text-an-ink"
          >
            {m}
          </span>
        ))}
      </Wrap>
    </section>
  );
}

function GetStarted() {
  return (
    <section className="bg-white">
      <Wrap className="pb-24">
        <div className="grid gap-8 rounded-[28px] bg-an-blue p-8 text-white shadow-[0_14px_0_var(--color-an-navy)] sm:p-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-center">
          <div>
            <h2 className="m-0 font-display text-[clamp(32px,4vw,44px)] leading-[1.1] font-extrabold">Get Started Today!</h2>
            <p className="mt-4 mb-0 max-w-[52ch] text-[17px] leading-[1.6] text-[#dcebff]">
              Ready to take your business to the next level? Contact us today to discuss how AlphaNet Solutions can help
              you achieve your goals.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-[14px] bg-white px-8 py-4 text-[16px] font-bold text-an-navy shadow-[0_6px_0_var(--color-an-cyan)] transition-transform hover:-translate-y-0.5 focus-visible:outline-white"
            >
              Contact Us
            </Link>
            <p className="m-0 text-[15px] leading-[1.6] text-[#dcebff]">
              Join us on this journey of innovation and growth. Together, let’s build the future!
            </p>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Standards />
        <Services />
        <Tracks />
        <Rcm />
        <Products />
        <WhyUs />
        <EstimateWizard />
        <GetStarted />
      </main>
      <a
        href="#estimate"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-[14px] bg-an-navy px-5 py-3 text-[15px] font-semibold text-white shadow-[0_5px_0_var(--color-an-cyan),0_14px_30px_rgba(11,31,75,.3)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
      >
        Get an estimate
      </a>
    </>
  );
}
