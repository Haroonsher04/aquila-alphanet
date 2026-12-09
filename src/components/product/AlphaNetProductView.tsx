"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Wrap, anBtnWhite } from "@/components/an";
import { PRODUCTS, PRODUCT_INK, PRODUCT_LINKS, PRODUCT_LOGO, type ProductKey } from "@/content/products";

/**
 * Product template in the AlphaNet theme (every product except Aquila, which keeps the claim form).
 * Each product brings its own accent colour; everything else is shared.
 */
export function AlphaNetProductView({ productKey }: { productKey: ProductKey }) {
  const p = PRODUCTS[productKey];
  const accent = PRODUCT_INK[productKey].ink;
  const logo = PRODUCT_LOGO[productKey];
  const all = p.sections;
  const titles = all.flatMap((s) => s.groups.map((g) => g.t));

  const [tab, setTab] = useState("All");
  const tabs = ["All", ...all.map((s) => s.cat)].map((label) => ({
    label,
    count: label === "All" ? titles.length : all.find((s) => s.cat === label)!.groups.length,
  }));
  const sections = tab === "All" ? all : all.filter((s) => s.cat === tab);
  const others = PRODUCT_LINKS.filter((l) => l.key !== productKey);

  const accentBtn =
    "inline-flex items-center justify-center rounded-[14px] px-7 py-4 text-[16px] font-semibold text-white shadow-[0_6px_0_var(--color-an-deep)] transition-transform hover:-translate-y-0.5";

  return (
    <div style={{ ["--accent" as string]: accent }}>
      {/* Hero */}
      <section className="border-b border-an-line bg-an-ice">
        <Wrap className="pt-8 pb-16">
          <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-[14px] text-an-slate">
            <Link href="/#products" className="hover:text-an-blue">
              Our Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[var(--accent)]">{p.name}</span>
          </nav>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3.5">
                {logo ? (
                  <Image src={logo} alt="" width={480} height={444} priority className="h-14 w-auto" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[var(--accent)] font-display text-[22px] font-extrabold text-white shadow-[5px_5px_0_var(--color-an-deep)]"
                  >
                    {p.name.charAt(0)}
                  </span>
                )}
                <span className="text-[13px] font-bold tracking-[.12em] text-an-slate uppercase">Product</span>
              </div>
              <h1 className="m-0 font-display text-[clamp(38px,5vw,56px)] leading-[1.05] font-extrabold tracking-[-.02em] text-an-navy">
                {p.name}
              </h1>
              <p className="m-0 max-w-[40ch] font-display text-[clamp(18px,1.8vw,21px)] leading-[1.4] font-bold text-[var(--accent)]">
                {p.tagline}
              </p>
              <div className="an-card flex flex-col gap-3 p-6 sm:p-7">
                <div className="text-[12px] font-bold tracking-[.12em] text-an-slate uppercase">Description</div>
                {p.intro.map((para) => (
                  <p key={para} className="m-0 max-w-[70ch] text-[16px] leading-[1.7] text-an-slate">
                    {para}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="w-full text-[12px] font-bold tracking-[.12em] text-an-slate uppercase">Next action</span>
                <Link href="/contact" className={`${accentBtn} bg-[var(--accent)]`}>
                  Request a Demo
                </Link>
                <a href="#features" className={anBtnWhite}>
                  Explore features ↓
                </a>
              </div>
            </div>

            <div className="an-card flex flex-col gap-3 !rounded-[22px] p-6 shadow-[0_12px_0_var(--color-an-ledge),0_30px_50px_-28px_rgba(10,79,214,.35)] lg:sticky lg:top-24 lg:[transform:perspective(1400px)_rotateY(-6deg)]">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-bold tracking-[.12em] text-an-slate uppercase">Platform map</span>
                <span className="font-display text-[14px] font-extrabold text-[var(--accent)]">{titles.length} modules</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] text-an-navy">
                {titles.map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[6px] h-2 w-2 flex-none rounded-[2px] bg-[var(--accent)]" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-1 flex flex-wrap gap-2 border-t border-an-line pt-3">
                {p.badges.map((b) => (
                  <span key={b} className="rounded-full bg-an-chip px-2.5 py-1 text-[12px] font-semibold text-an-ink">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* Capabilities */}
      <section id="features" className="scroll-mt-24 bg-an-surface">
        <Wrap className="py-20">
          <div className="text-[13px] font-bold tracking-[.14em] text-[var(--accent)] uppercase">Capabilities</div>
          <h2 className="mt-3 mb-0 font-display text-[clamp(30px,3.6vw,40px)] leading-[1.1] font-extrabold text-an-navy">
            Everything inside {p.name}
          </h2>

          {all.length > 1 && (
            <div role="tablist" aria-label="Capability categories" className="sticky top-[76px] z-20 mt-7 -mx-1 flex flex-wrap gap-2.5 bg-an-surface/95 px-1 py-2 backdrop-blur-[6px]">
              {tabs.map((t) => {
                const on = t.label === tab;
                return (
                  <button
                    key={t.label}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTab(t.label)}
                    className={`min-h-[46px] rounded-[12px] px-5 py-2.5 text-[15px] font-semibold ${
                      on
                        ? "bg-an-deep text-white shadow-[0_5px_0_var(--accent)]"
                        : "border border-an-line bg-an-surface text-an-navy hover:border-[var(--accent)]"
                    }`}
                  >
                    {t.label} · {t.count}
                  </button>
                );
              })}
            </div>
          )}

          {sections.map((s) => (
            <div key={s.cat} className="mt-10">
              <h3 className="m-0 font-display text-[24px] font-extrabold text-an-navy">{s.cat}</h3>
              {s.d && <p className="mt-2 mb-0 max-w-[72ch] text-[16px] leading-[1.65] text-an-slate">{s.d}</p>}
              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {s.groups.map((g) => (
                  <div key={g.t} className="an-card flex flex-col gap-3.5 p-6">
                    <h4 className="m-0 font-display text-[18px] leading-[1.3] font-bold text-an-navy">{g.t}</h4>
                    {g.d && <p className="m-0 text-[14.5px] leading-[1.6] text-an-slate">{g.d}</p>}
                    <ul className="m-0 flex flex-1 list-none flex-col gap-2 p-0 text-[14px] text-an-ink">
                      {g.items.map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <span aria-hidden="true" className="font-bold text-[var(--accent)]">
                            ✓
                          </span>
                          {it}
                        </li>
                      ))}
                    </ul>
                    {g.note && <p className="m-0 border-t border-an-line pt-3 text-[13.5px] leading-[1.6] text-an-slate">{g.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Wrap>
      </section>

      {/* Closing statement */}
      <section className="bg-an-surface">
        <Wrap className="pb-20">
          <div className="grid gap-8 rounded-[28px] bg-[var(--accent)] p-8 text-white shadow-[0_14px_0_var(--color-an-deep)] sm:p-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,3fr)] lg:items-center">
            <div className="flex flex-col gap-4">
              <h2 className="m-0 font-display text-[clamp(26px,3vw,34px)] leading-[1.15] font-extrabold">{p.closingKicker}</h2>
              {p.closing.map((cl) => (
                <p key={cl} className="m-0 max-w-[70ch] text-[17px] leading-[1.65]">
                  {cl}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[14px] bg-an-surface px-6 py-4 text-[16px] font-bold text-an-navy shadow-[0_5px_0_var(--color-an-deep)] focus-visible:outline-white"
              >
                Request a Demo
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[14px] border-[1.5px] border-white px-6 py-3.5 text-[16px] font-bold text-white focus-visible:outline-white"
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </Wrap>
      </section>

      {/* Cross-links */}
      <section className="bg-an-surface">
        <Wrap className="pb-24">
          <h3 className="m-0 font-display text-[26px] font-extrabold text-an-navy">More from AlphaNet</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {others.map((o) => (
              <Link key={o.key} href={o.href} className="an-card group flex flex-col gap-2 p-6 transition-transform hover:-translate-y-1">
                <span className="text-[12px] font-semibold text-an-slate">Product</span>
                <span className="font-display text-[17px] font-bold text-an-navy">{PRODUCTS[o.key].name}</span>
                <span className="text-[14px] leading-[1.55] text-an-slate">{o.tag}</span>
                <span className="mt-auto pt-3 text-[14.5px] font-semibold text-an-blue underline-offset-4 group-hover:underline">
                  View product →
                </span>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>
    </div>
  );
}
