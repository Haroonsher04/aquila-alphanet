"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wrap, anBtnBlue } from "@/components/an";
import { NetworkStage } from "./NetworkStage";

const STATS = [
  { v: "11+", l: "Years Exp", tone: "text-an-navy" },
  { v: "99.8%", l: "Client Retention", tone: "text-an-blue" },
  { v: "50+", l: "Enterprise Apps Delivered", tone: "text-an-cyan" },
  { v: "5", l: "In-house Products", tone: "text-an-navy" },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setT(`${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`);
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <code className="font-mono text-[12.5px] text-an-cyan">{t || "--:--"}</code>;
}

export function Hero() {
  const [msg, setMsg] = useState("Connecting services…");
  return (
    <section>
      <Wrap className="pt-14 pb-6 text-center lg:pt-16">
        <div className="font-mono text-[12px] tracking-[.18em] text-an-cyan uppercase">
          <span className="mr-2 inline-block h-[7px] w-[7px] animate-pulse rounded-full bg-an-cyan align-[1px] shadow-[0_0_10px_#22d3ee]" />
          Welcome to AlphaNet Solutions!
        </div>
        <h1 className="mx-auto mt-4 mb-0 max-w-[18ch] font-display text-[clamp(36px,5.2vw,64px)] leading-[1.05] font-extrabold tracking-[-.02em] text-an-navy">
          We Don&apos;t Just Build Software.{" "}
          <span className="bg-linear-to-r from-[#6fb2ff] to-an-cyan bg-clip-text text-transparent">We Build Digital Market Leaders.</span>
        </h1>
        <p className="mx-auto mt-5 mb-0 font-display text-[20px] font-bold text-an-ink">Your Partner in Innovative Software Solutions</p>
        <p className="mx-auto mt-3 mb-0 max-w-[64ch] text-[17px] leading-[1.65] text-an-slate">
          At AlphaNet Solutions, we are dedicated to transforming your ideas into reality through cutting-edge technology and
          expert craftsmanship. With over 11+ years of experience in the software and IT industry, we provide a comprehensive
          suite of services designed to meet the diverse needs of our clients.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a href="#estimate" className={anBtnBlue}>
            Launch Your Project
          </a>
          <Link
            href="/products/aquila-ehr"
            className="inline-flex items-center gap-2.5 rounded-[14px] border border-[#e0414d]/60 bg-[#e0414d]/10 px-6 py-4 text-[16px] font-bold text-[#ffb3b9] shadow-[0_0_24px_rgba(224,65,77,.18)] transition-transform hover:-translate-y-0.5"
          >
            Explore AquilaEHR
            <span className="rounded-[6px] bg-[#e0414d] px-2 py-0.5 text-[11px] text-white">Flagship</span>
          </Link>
        </div>
      </Wrap>

      <Wrap>
        <NetworkStage onMessage={setMsg} />
        <div className="mx-auto mt-2 mb-16 max-w-[900px] overflow-hidden rounded-[18px] border border-an-line bg-[linear-gradient(180deg,rgba(14,22,40,.82),rgba(8,13,26,.82))] shadow-[0_30px_80px_rgba(0,0,0,.5)] backdrop-blur-[8px]">
          <div className="flex min-h-14 items-baseline gap-3.5 border-b border-an-line px-5 py-4 text-left text-[15px] text-an-ink">
            <Clock />
            <span>{msg}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.l}
                className={`px-5 py-4 text-left ${i < 3 ? "sm:border-r" : ""} ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b sm:border-b-0" : ""} border-an-line`}
              >
                <div className={`font-display text-[28px] font-extrabold ${s.tone}`}>{s.v}</div>
                <div className="text-[13px] text-an-slate">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}
