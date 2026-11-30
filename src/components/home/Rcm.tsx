import { H2, Section } from "@/components/an";
import Link from "next/link";
import { RCM } from "@/content/home";

/** The 16-step RCM lifecycle, set as raised tiles on navy with their EDI transaction codes. */
export function Rcm() {
  const rows = RCM.map((r) => r.split("|") as [string, string?]);

  return (
    <Section id="rcm" tone="navy">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28">
          <div className="text-[13px] font-semibold tracking-[.14em] text-an-cyan-soft uppercase">Revenue Cycle</div>
          <H2 className="!text-[clamp(28px,3.2vw,38px)]">End-to-End Revenue Cycle Management (RCM)</H2>
          <p className="m-0 text-[16px] leading-[1.7] text-an-mist">
            We provide comprehensive Revenue Cycle Management services designed to optimize the complete financial
            lifecycle of healthcare organizations—from patient registration and insurance verification to claim
            submission, payment posting, denial management, and accounts receivable follow-up.
          </p>
          <p className="m-0 text-[16px] leading-[1.7] text-an-mist">
            Our RCM services combine healthcare operational expertise, technology, EDI workflows, and revenue-cycle
            analytics to help practices improve collections, reduce claim delays, and maintain greater visibility into
            their financial performance.
          </p>
          <Link
            href="/medical-billing-services"
            className="self-start rounded-[14px] bg-an-cyan px-6 py-3.5 text-[15px] font-bold text-[#04233a] shadow-[0_6px_0_var(--color-an-cyan-ink)] transition-transform hover:-translate-y-0.5"
          >
            Medical billing &amp; RCM services →
          </Link>
        </div>

        <ol className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2" aria-label="Our RCM Services Include">
          {rows.map(([label, code], i) => (
            <li
              key={label}
              className="flex items-center gap-3.5 rounded-[12px] border border-[#22448c] bg-an-night px-4 py-3 shadow-[6px_6px_0_#06122f]"
            >
              <span className="w-6 flex-none font-display text-[13px] font-extrabold text-an-cyan-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-[14px] leading-[1.4] font-semibold text-white">{label}</span>
              {code && (
                <span className="flex-none rounded-[6px] bg-an-cyan-soft px-2 py-1 font-display text-[11px] font-bold text-[#04233a]">
                  {code}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
