import Image from "next/image";
import type { ReactNode } from "react";

/*
 * AlphaNet design primitives: logo blues on white, Montserrat headings, and "3D"
 * cards that stand on a solid ledge (a hard offset shadow instead of a blur).
 */

export const anBtnBlue =
  "inline-flex items-center justify-center gap-2 rounded-[14px] bg-an-blue px-7 py-4 text-[16px] font-semibold text-white shadow-[0_6px_0_var(--color-an-blue-deep),0_20px_40px_-14px_rgba(10,79,214,.55)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_2px_0_var(--color-an-blue-deep)] disabled:opacity-60";
export const anBtnNavy =
  "inline-flex items-center justify-center gap-2 rounded-[12px] bg-an-navy px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_5px_0_var(--color-an-cyan)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-60";
export const anBtnWhite =
  "inline-flex items-center justify-center gap-2 rounded-[14px] border border-an-line bg-white px-7 py-4 text-[16px] font-semibold text-an-navy shadow-[0_6px_0_var(--color-an-ledge-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5";

export const anCard = "an-card";

/** Page-width container used by every AlphaNet section. */
export function Wrap({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

const TONES = {
  white: "bg-white",
  ice: "bg-an-ice border-y border-[#e1eaf8]",
  navy: "bg-an-navy text-white",
} as const;

export function Section({
  id,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${TONES[tone]}`}>
      <Wrap className={`py-20 sm:py-24 ${className}`}>{children}</Wrap>
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`an-eyebrow ${className}`}>{children}</div>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`m-0 font-display text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-.02em] ${className}`}>
      {children}
    </h2>
  );
}

/** A small CSS cube (three shaded faces) used as a 3D service glyph. */
export function Cube({ face, side, top }: { face: string; side: string; top: string }) {
  return (
    <span aria-hidden="true" className="block h-[54px] w-[54px] [perspective:300px]">
      <span className="relative m-3 block h-[30px] w-[30px] [transform:rotateX(-28deg)_rotateY(42deg)] [transform-style:preserve-3d]">
        <span className="absolute inset-0 [transform:translateZ(15px)]" style={{ background: face }} />
        <span className="absolute inset-0 [transform:rotateY(90deg)_translateZ(15px)]" style={{ background: side }} />
        <span className="absolute inset-0 [transform:rotateX(90deg)_translateZ(15px)]" style={{ background: top }} />
      </span>
    </span>
  );
}

export const CUBES = [
  { face: "#1E7BF0", side: "#0A4FD6", top: "#7FB8FF" },
  { face: "#12B5EA", side: "#0784B5", top: "#9BE3FA" },
  { face: "#1D3A7A", side: "#0B1F4B", top: "#4F6BA8" },
];

/** AlphaNet wordmark: logo "A" plus Alpha/Net set like the logo, with the company line under it. */
export function AlphaNetWordmark() {
  return (
    <span className="flex items-center gap-3">
      <Image src="/brand/alphanet-mark.png" alt="" width={240} height={179} priority className="h-10 w-auto" />
      <span className="leading-none">
        <span className="block font-display text-[21px] font-extrabold tracking-[-.01em] text-an-navy">
          Alpha<span className="text-an-blue">Net</span>
        </span>
        <span className="mt-1 block text-[9.5px] font-semibold tracking-[.28em] text-an-slate">SOLUTIONS · HASH LLC</span>
      </span>
    </span>
  );
}
