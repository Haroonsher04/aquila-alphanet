"use client";

import { useState } from "react";
import { Eyebrow, H2, Section } from "@/components/an";
import { PIPELINE } from "@/content/home";

const REASONS = [
  { t: "Expert Team", d: "Our skilled professionals bring extensive industry experience and technical knowledge to every project." },
  {
    t: "Client-Centric Approach",
    d: "We collaborate closely with you to ensure your vision is realized, delivering solutions that exceed expectations.",
  },
  {
    t: "Cutting-Edge Technology",
    d: "We leverage the latest tools and technologies to provide modern, efficient solutions tailored to your needs.",
  },
];

/** "How we work" numbers are set as extruded 3D type: a stack of offset text shadows from cyan to navy. */
const EXTRUDE =
  "[text-shadow:1px_1px_0_#0E9BD6,2px_2px_0_#0A82CF,3px_3px_0_#0A6AC9,4px_4px_0_#0A4FD6,5px_5px_0_#08399E,6px_6px_0_#0B1F4B]";

export function WhyUs() {
  const [stage, setStage] = useState(0);
  const cur = PIPELINE[stage];

  return (
    <Section id="why" tone="ice">
      <div className="flex flex-col gap-3">
        <Eyebrow>Why Choose Us?</Eyebrow>
        <H2>Eleven years of shipping, measured.</H2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {REASONS.map((r) => (
          <div key={r.t} className="an-card flex flex-col gap-3 p-7">
            <h3 className="m-0 font-display text-[20px] font-bold text-an-navy">{r.t}</h3>
            <p className="m-0 text-[15px] leading-[1.65] text-an-slate">{r.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4">
        <h3 className="m-0 font-display text-[clamp(24px,2.6vw,30px)] font-extrabold text-an-navy">How we work</h3>
        <p className="m-0 text-[15px] text-an-slate">Click a stage to see what you get.</p>
      </div>
      <div role="tablist" aria-label="How we work" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PIPELINE.map((p, i) => {
          const on = i === stage;
          return (
            <button
              key={p.n}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="stage-panel"
              onClick={() => setStage(i)}
              className={`flex flex-col gap-2 rounded-[18px] p-6 text-left transition-transform hover:-translate-y-0.5 ${
                on ? "bg-an-navy text-white shadow-[0_8px_0_var(--color-an-cyan)]" : "an-card"
              }`}
            >
              <span className={`font-display text-[44px] leading-none font-extrabold text-an-cyan ${EXTRUDE}`}>{p.n}</span>
              <span className={`mt-3 font-display text-[13px] font-extrabold ${on ? "text-an-cyan-soft" : "text-an-cyan-ink"}`}>
                Stage {p.n}
              </span>
              <span className="font-display text-[20px] font-extrabold">{p.name}</span>
              <span className={`text-[14px] leading-[1.5] ${on ? "text-an-mist" : "text-an-slate"}`}>{p.note}</span>
            </button>
          );
        })}
      </div>
      <div id="stage-panel" role="tabpanel" className="an-card mt-5 flex flex-col gap-2 !rounded-[18px] px-7 py-6">
        <div className="text-[12px] font-bold tracking-[.12em] text-an-cyan-ink uppercase">Deliverable — {cur.name}</div>
        <p className="m-0 max-w-[80ch] text-[17px] leading-[1.6] text-an-navy">{cur.detail}</p>
      </div>
    </Section>
  );
}
