import Image from "next/image";
import Link from "next/link";
import { Wrap, anBtnBlue } from "@/components/an";

const STATS = [
  { v: "11+", l: "Years Exp", pos: "left-0 top-10", tone: "text-an-navy" },
  { v: "99.8%", l: "Client Retention", pos: "right-0 top-28", tone: "text-an-blue" },
  { v: "50+", l: "Enterprise Apps Delivered", pos: "left-2 bottom-2", tone: "text-an-cyan-ink" },
  { v: "5", l: "In-house Products", pos: "right-5 bottom-5", tone: "text-an-navy" },
];

/** The 3D stack: three tilted glass layers with the logo mark floating above them. */
function Stack() {
  const layer =
    "absolute inset-0 box-border rounded-[22px] p-[22px] font-display text-[13px] font-bold [backface-visibility:hidden]";
  return (
    <div className="relative mx-auto h-[440px] w-full max-w-[520px] [perspective:1400px] sm:h-[500px]">
      <div
        aria-hidden="true"
        className="absolute top-[60%] left-1/2 -mt-[110px] -ml-[150px] h-[200px] w-[300px] [transform:rotateX(58deg)_rotateZ(-42deg)] [transform-style:preserve-3d] sm:-ml-[160px] sm:h-[220px] sm:w-[320px]"
      >
        <div className={`${layer} bg-an-navy text-[#8fa6d6] shadow-[0_60px_70px_rgba(11,31,75,.35)]`}>Cloud &amp; DevOps</div>
        <div className={`${layer} bg-[rgba(10,79,214,.78)] text-[#dcebff] [transform:translateZ(70px)]`}>Custom Software</div>
        <div className={`${layer} border border-white bg-[rgba(18,181,234,.55)] text-white [transform:translateZ(140px)]`}>
          AI &amp; Workflow Automation
        </div>
      </div>
      <Image
        src="/brand/alphanet-mark.png"
        alt=""
        width={240}
        height={179}
        priority
        className="absolute top-0 left-1/2 h-[150px] w-auto -translate-x-1/2 drop-shadow-[0_18px_18px_rgba(11,31,75,.3)] sm:h-[160px]"
      />
      {STATS.map((s) => (
        <div key={s.l} className={`an-card absolute !rounded-[16px] px-4 py-3 shadow-[0_8px_0_var(--color-an-ledge-deep)] ${s.pos}`}>
          <div className={`font-display text-[24px] font-extrabold sm:text-[26px] ${s.tone}`}>{s.v}</div>
          <div className="text-[12.5px] text-an-slate sm:text-[13px]">{s.l}</div>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="border-b border-[#e1eaf8] bg-an-ice">
      <Wrap className="grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:pt-16 lg:pb-20">
        <div className="flex flex-col gap-6">
          <div className="font-display text-[18px] font-bold text-an-blue">Welcome to AlphaNet Solutions!</div>
          <h1 className="m-0 font-display text-[clamp(38px,5vw,58px)] leading-[1.06] font-extrabold tracking-[-.02em] text-an-navy">
            We Don&apos;t Just Build Software. <span className="text-an-blue">We Build Digital Market Leaders.</span>
          </h1>
          <div className="flex flex-col gap-3">
            <p className="m-0 font-display text-[21px] font-bold text-an-navy">Your Partner in Innovative Software Solutions</p>
            <p className="m-0 max-w-[60ch] text-[17px] leading-[1.65] text-an-slate">
              At AlphaNet Solutions, we are dedicated to transforming your ideas into reality through cutting-edge
              technology and expert craftsmanship. With over 11+ years of experience in the software and IT industry, we
              provide a comprehensive suite of services designed to meet the diverse needs of our clients.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#estimate" className={anBtnBlue}>
              Launch Your Project
            </a>
            <Link
              href="/products/aquila-ehr"
              className="inline-flex items-center gap-2.5 rounded-[14px] border-[1.5px] border-[#d7333f] bg-white px-6 py-4 text-[16px] font-bold text-[#c42b37] shadow-[0_6px_0_#f1c6ca] transition-transform hover:-translate-y-0.5"
            >
              Explore AquilaEHR
              <span className="rounded-[6px] bg-[#c42b37] px-2 py-0.5 text-[11px] text-white">Flagship</span>
            </Link>
          </div>
        </div>
        <Stack />
      </Wrap>
    </section>
  );
}
