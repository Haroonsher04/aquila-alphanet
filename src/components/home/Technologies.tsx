"use client";

import { useEffect, useState } from "react";
import { CUBES, Cube, Eyebrow, H2, Section } from "@/components/an";
import { TECHNOLOGIES } from "@/content/technologies";

export function Technologies() {
  const [tab, setTab] = useState(0);
  const t = TECHNOLOGIES[tab];

  // Open the matching tab when arriving from the header menu (e.g. /#technologies-backend).
  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.replace("#technologies-", "");
      const i = TECHNOLOGIES.findIndex((x) => x.slug === slug);
      if (i >= 0) {
        setTab(i);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Section id="technologies">
      {TECHNOLOGIES.map((x) => (
        <span key={x.slug} id={`technologies-${x.slug}`} className="block scroll-mt-24" aria-hidden="true" />
      ))}
      <div className="flex flex-col gap-3">
        <Eyebrow>Our Technologies</Eyebrow>
        <H2>The stack we build with.</H2>
      </div>

      <div className="mt-10 grid items-start gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div role="tablist" aria-label="Our Technologies" aria-orientation="vertical" className="flex flex-col gap-2">
          {TECHNOLOGIES.map((x, i) => {
            const on = i === tab;
            return (
              <button
                key={x.slug}
                type="button"
                role="tab"
                id={`tech-tab-${i}`}
                aria-selected={on}
                aria-controls="tech-panel"
                onClick={() => setTab(i)}
                className={`min-h-12 rounded-[12px] px-[18px] py-3.5 text-left text-[15px] font-semibold transition-colors ${
                  on
                    ? "bg-an-blue text-white shadow-[0_5px_0_var(--color-an-blue-deep)]"
                    : "border border-an-line bg-an-surface text-an-navy hover:border-an-blue hover:text-an-blue"
                }`}
              >
                {x.name}
              </button>
            );
          })}
        </div>

        <div
          id="tech-panel"
          role="tabpanel"
          aria-labelledby={`tech-tab-${tab}`}
          className="an-card flex flex-col gap-4 !rounded-[24px] p-7 shadow-[0_12px_0_var(--color-an-ledge),0_40px_60px_-30px_rgba(10,79,214,.4)] sm:p-9 lg:[transform:perspective(1400px)_rotateY(-4deg)]"
        >
          <div className="flex items-center gap-3">
            <Cube {...CUBES[tab % CUBES.length]} />
            <div className="text-[12px] font-bold tracking-[.14em] text-an-cyan-ink uppercase">Technology</div>
          </div>
          <h3 className="m-0 font-display text-[26px] leading-[1.25] font-extrabold text-an-navy">{t.name}</h3>
          <ul className="m-0 mt-1 flex list-none flex-wrap gap-2 p-0">
            {t.items.map((c) => (
              <li key={c} className="rounded-full bg-an-chip px-3 py-1.5 text-[14px] font-semibold text-an-blue">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
