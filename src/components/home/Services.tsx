"use client";

import { useEffect, useState } from "react";
import { CUBES, Cube, Eyebrow, H2, Section } from "@/components/an";
import Link from "next/link";
import { SERVICES, SERVICE_GROUPS, serviceSlug } from "@/content/home";

export function Services() {
  const [svc, setSvc] = useState(0);
  const s = SERVICES[svc];

  // Open the matching tab when arriving from the header menu (e.g. /#services-cloud-devops-services).
  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.replace("#services-", "");
      const i = SERVICES.findIndex((x) => serviceSlug(x.title) === slug);
      if (i < 0) return;
      setSvc(i);
      // Desktop: centre the chosen tab (its detail panel sits beside it). Mobile: jump to the detail panel below the list.
      requestAnimationFrame(() => {
        const desktop = window.innerWidth >= 1024;
        document
          .getElementById(desktop ? `svc-tab-${i}` : "svc-panel")
          ?.scrollIntoView({ block: desktop ? "center" : "start" });
      });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Section id="services">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <Eyebrow>Our Services</Eyebrow>
          <H2>From concept to deployment.</H2>
        </div>
        <p className="m-0 max-w-[52ch] text-[16px] leading-[1.65] text-an-slate">
          From concept to deployment, AlphaNet Solutions — HASH LLC delivers end-to-end software, healthcare technology,
          cloud, and digital transformation services designed to help businesses build, modernize, and scale.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div role="tablist" aria-label="Our Services" aria-orientation="vertical" className="flex flex-col gap-2">
          {SERVICE_GROUPS.map((g, gi) => (
            <div key={g} className={`flex flex-col gap-2 ${gi > 0 ? "mt-4" : ""}`} role="presentation">
              <div className="text-[12px] font-bold tracking-[.14em] text-an-blue uppercase">{g}</div>
              {SERVICES.map((x, i) => {
              if (x.group !== g) return null;
              const on = i === svc;
              return (
                <button
                  key={x.title}
                  type="button"
                  role="tab"
                  id={`svc-tab-${i}`}
                  aria-selected={on}
                  aria-controls="svc-panel"
                  onClick={() => setSvc(i)}
                  className={`min-h-12 scroll-mt-28 rounded-[12px] px-[18px] py-3.5 text-left text-[15px] font-semibold transition-colors ${
                    on
                      ? "bg-an-blue text-white shadow-[0_5px_0_var(--color-an-blue-deep)]"
                      : "border border-an-line bg-an-surface text-an-navy hover:border-an-blue hover:text-an-blue"
                  }`}
                >
                  {x.title}
                </button>
              );
            })}
            </div>
          ))}
        </div>

        <div
          id="svc-panel"
          style={{ scrollMarginTop: 96 }}
          role="tabpanel"
          aria-labelledby={`svc-tab-${svc}`}
          className="an-card flex flex-col gap-4 !rounded-[24px] p-7 shadow-[0_12px_0_var(--color-an-ledge),0_40px_60px_-30px_rgba(10,79,214,.4)] sm:p-9 lg:sticky lg:top-24 lg:[transform:perspective(1400px)_rotateY(-4deg)]"
        >
          <div className="flex items-center gap-3">
            <Cube {...CUBES[svc % CUBES.length]} />
            <div className="text-[12px] font-bold tracking-[.14em] text-an-cyan-ink uppercase">Service detail</div>
          </div>
          <h3 className="m-0 font-display text-[26px] leading-[1.25] font-extrabold text-an-navy">{s.title}</h3>
          {s.body.map((para) => (
            <p key={para} className="m-0 max-w-[68ch] text-[16px] leading-[1.7] text-an-slate">
              {para}
            </p>
          ))}
          <ul className="m-0 mt-1 flex list-none flex-wrap gap-2 p-0">
            {s.chips.map((c) => (
              <li key={c} className="rounded-full bg-an-chip px-3 py-1.5 text-[13px] font-semibold text-an-blue">
                {c}
              </li>
            ))}
          </ul>
          {s.link && (
            <Link href={s.link.href} className="text-[15px] font-bold text-an-blue underline-offset-4 hover:underline">
              {s.link.label}
            </Link>
          )}
        </div>
      </div>
    </Section>
  );
}

const TRACKS = [
  { n: "01", title: "Healthcare Software Development", body: "EHR/PMS, Patient Portal, AI, Integrations" },
  { n: "02", title: "EHR/PM Deployment & White-Labeling", body: "Existing software deployment, cloud, branding, customization" },
  { n: "03", title: "End-to-End RCM Services", body: "Billing, Coding, Claims, ERA, Denials, AR & Collections" },
];

export function Tracks() {
  return (
    <Section tone="ice" className="!py-16 sm:!py-20">
      <Eyebrow>Healthcare tracks</Eyebrow>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {TRACKS.map((t, i) => (
          <div key={t.n} className="an-card flex flex-col gap-3 p-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-[13px] font-extrabold text-an-cyan-ink">Track {t.n}</span>
              <Cube {...CUBES[i]} />
            </div>
            <h3 className="m-0 font-display text-[20px] leading-[1.25] font-bold text-an-navy">{t.title}</h3>
            <p className="m-0 text-[15px] leading-[1.6] text-an-slate">{t.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
