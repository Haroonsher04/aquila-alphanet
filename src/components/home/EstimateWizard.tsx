"use client";

import { useState } from "react";
import { Eyebrow, H2, Section, anBtnNavy } from "@/components/an";
import { BUDGETS, SCOPES, TIMELINES } from "@/content/home";
import { CONTACT } from "@/content/site";
import { submitLead } from "@/lib/submitLead";

/** Scope weight → indicative build window (README § Estimate wizard). */
function estimateWindow(scope: string[]) {
  const total = scope.reduce((s, k) => s + (SCOPES.find((x) => x.key === k)?.w ?? 0), 0);
  if (!total) return "Pick a scope";
  if (total <= 8) return "3 – 5 weeks";
  if (total <= 16) return "6 – 10 weeks";
  if (total <= 30) return "3 – 5 months";
  return "5 – 8 months";
}

const EMPTY = { scope: [] as string[], budget: "", timeline: "", name: "", email: "", phone: "" };
const STEPS = ["1 · Scope", "2 · Scale", "3 · Contact"];

function Radio({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className="grid h-[18px] w-[18px] flex-none place-items-center rounded-full border-2 border-an-blue">
      {on && <span className="h-2 w-2 rounded-full bg-an-blue" />}
    </span>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-5 w-5 flex-none place-items-center rounded-[6px] border-2 text-[12px] font-bold text-white ${on ? "border-an-blue bg-an-blue" : "border-an-line bg-an-surface"}`}
    >
      {on ? "✓" : ""}
    </span>
  );
}

const input =
  "mt-1.5 block w-full rounded-[10px] border border-an-line bg-an-surface px-3 py-3 text-[15px] text-an-navy outline-none placeholder:text-[#8a95ad] focus:border-an-blue focus:ring-2 focus:ring-an-blue/20";

export function EstimateWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const estimate = estimateWindow(form.scope);
  const set = (patch: Partial<typeof EMPTY>) => setForm((f) => ({ ...f, ...patch }));
  const scopeNames = form.scope.map((k) => SCOPES.find((x) => x.key === k)!.name);

  const back = () => {
    if (sent) {
      setSent(false);
      setStep(1);
      setForm(EMPTY);
    } else if (step > 1) setStep(step - 1);
  };
  const next = async () => {
    if (sent || busy) return;
    if (step < 3) return setStep(step + 1);
    setBusy(true);
    setFailed(false);
    const ok = await submitLead("estimate-wizard", {
      name: form.name,
      email: form.email,
      phone: form.phone,
      scope: scopeNames,
      budget: form.budget,
      timeline: form.timeline,
      estimate,
    });
    setBusy(false);
    if (ok) setSent(true);
    else setFailed(true);
  };

  return (
    <Section id="estimate">
      <div className="flex flex-col gap-3">
        <Eyebrow>Project Estimate</Eyebrow>
        <H2>Three steps to a call back.</H2>
      </div>

      <div className="an-card mt-8 overflow-hidden !rounded-[24px] shadow-[0_12px_0_var(--color-an-ledge)]">
        <ol className="m-0 grid list-none grid-cols-3 border-b border-an-line p-0">
          {STEPS.map((label, i) => {
            const done = step > i + 1 || sent;
            const on = step === i + 1 && !sent;
            return (
              <li
                key={label}
                aria-current={on ? "step" : undefined}
                className={`flex items-center gap-2 px-3 py-4 text-[14px] font-bold sm:px-6 sm:text-[15px] ${
                  on ? "bg-an-blue text-white" : done ? "bg-an-chip text-an-blue" : "text-an-slate"
                }`}
              >
                {done && <span aria-hidden="true">✓</span>}
                {label}
              </li>
            );
          })}
        </ol>

        <div className="p-5 sm:p-8">
          {step === 1 && !sent && (
            <fieldset className="m-0 border-0 p-0">
              <legend className="p-0">
                <span className="block font-display text-[22px] font-extrabold text-an-navy">What are we building?</span>
                <span className="mt-1 block text-[15px] text-an-slate">Pick everything that applies.</span>
              </legend>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SCOPES.map((x) => {
                  const on = form.scope.includes(x.key);
                  return (
                    <button
                      key={x.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => set({ scope: on ? form.scope.filter((k) => k !== x.key) : form.scope.concat(x.key) })}
                      className={`flex gap-3 rounded-[14px] p-4 text-left transition-colors ${
                        on ? "border-2 border-an-blue bg-an-chip" : "border border-an-line bg-an-surface hover:border-an-blue"
                      }`}
                    >
                      <Tick on={on} />
                      <span>
                        <span className="block text-[16px] leading-tight font-bold text-an-navy">{x.name}</span>
                        <span className="mt-1 block text-[13.5px] leading-[1.45] text-an-slate">{x.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 2 && !sent && (
            <div>
              <h3 className="m-0 font-display text-[22px] font-extrabold text-an-navy">Scale and timing</h3>
              <div className="mt-5 grid gap-8 md:grid-cols-2">
                {(
                  [
                    ["Budget range", BUDGETS, "budget"],
                    ["Start window", TIMELINES, "timeline"],
                  ] as const
                ).map(([title, opts, key]) => (
                  <div key={key} role="radiogroup" aria-label={title}>
                    <div className="text-[12.5px] font-bold tracking-[.1em] text-an-cyan-ink uppercase">{title}</div>
                    <div className="mt-2 flex flex-col gap-2">
                      {opts.map((o) => {
                        const on = form[key] === o;
                        return (
                          <button
                            key={o}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => set({ [key]: o })}
                            className={`flex w-full items-center gap-3 rounded-[12px] px-4 py-3 text-left text-[15px] text-an-navy ${
                              on ? "border-2 border-an-blue bg-an-chip" : "border border-an-line bg-an-surface hover:border-an-blue"
                            }`}
                          >
                            <Radio on={on} />
                            {o}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 rounded-[14px] bg-an-deep px-5 py-5 text-white shadow-[0_6px_0_var(--color-an-cyan)]">
                <span className="text-[15px] text-an-mist">Indicative build window for what you picked</span>
                <span aria-live="polite" className="font-display text-[26px] font-extrabold">
                  {estimate}
                </span>
              </div>
            </div>
          )}

          {step === 3 && !sent && (
            <div>
              <h3 className="m-0 font-display text-[22px] font-extrabold text-an-navy">Where do we call you?</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {(
                  [
                    ["name", "Full name", "text", "name"],
                    ["email", "Work email", "email", "email"],
                    ["phone", "Phone", "tel", "tel"],
                  ] as const
                ).map(([key, label, type, ac]) => (
                  <label key={key} className="block text-[13px] font-semibold text-an-navy">
                    {label}
                    <input
                      type={type}
                      autoComplete={ac}
                      value={form[key]}
                      onChange={(e) => set({ [key]: e.target.value })}
                      placeholder={label}
                      className={input}
                    />
                  </label>
                ))}
              </div>
              <dl className="m-0 mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Scope", scopeNames.length ? scopeNames.join(", ") : "Not selected"],
                  ["Budget", form.budget || "Not selected"],
                  ["Start", form.timeline || "Not selected"],
                  ["Estimated window", estimate],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[12px] bg-an-ice p-4">
                    <dt className="text-[12px] font-bold tracking-[.1em] text-an-cyan-ink uppercase">{k}</dt>
                    <dd className="m-0 mt-1 text-[14.5px] leading-[1.55] text-an-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              {failed && (
                <p role="alert" className="mt-4 mb-0 text-[15px] font-semibold text-[#ff8a94]">
                  Something went wrong. Please try again or email{" "}
                  <a className="underline" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                  .
                </p>
              )}
            </div>
          )}

          {sent && (
            <div role="status" className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <div>
                <h3 className="m-0 font-display text-[22px] font-extrabold text-an-navy">
                  Request received. We&apos;ll call within one business day.
                </h3>
                <p className="mt-3 mb-0 text-[15.5px] text-an-slate">
                  Prefer email? Write to{" "}
                  <a className="font-semibold text-an-blue underline" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                  .
                </p>
              </div>
              <span
                aria-hidden="true"
                className="grid h-20 w-20 place-items-center rounded-full bg-an-blue text-[34px] text-white shadow-[0_6px_0_var(--color-an-blue-deep)]"
              >
                ✓
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-an-line px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={back}
            className="text-[15px] font-semibold text-an-slate hover:text-an-navy disabled:hover:text-an-slate"
            disabled={!sent && step === 1}
          >
            {sent ? "Start over" : step === 1 ? "Step 1 of 3" : "Back"}
          </button>
          <button type="button" onClick={next} disabled={busy || sent} className={anBtnNavy}>
            {sent ? "Submitted" : step === 3 ? "Get my call back" : "Continue"}
          </button>
        </div>
      </div>
    </Section>
  );
}
