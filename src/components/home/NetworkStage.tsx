"use client";

import { useEffect, useRef, useState } from "react";

const SERVICES: { name: string; side: "left" | "right"; flagship?: boolean }[] = [
  { name: "Healthcare Software & EHR/PM", side: "left", flagship: true },
  { name: "Revenue Cycle Management", side: "left" },
  { name: "EHR/PM Deployment & Re-branding", side: "left" },
  { name: "Cloud & DevOps", side: "left" },
  { name: "API & System Integration", side: "left" },
  { name: "AI & Workflow Automation", side: "right" },
  { name: "UI/UX & Product Modernization", side: "right" },
  { name: "Branding & Logo Design", side: "right" },
  { name: "Software Support & Maintenance", side: "right" },
];

type Part = { t: number; s: number; r: number; dim?: boolean };
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const NODE_W = 300;

/**
 * Homepage hero visual: a rotating network sphere (AlphaNet's core) with every service wired to it.
 * One service at a time lights up and sends glowing particles into the sphere.
 */
export function NetworkStage({ onMessage }: { onMessage?: (text: string) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [states, setStates] = useState<number[]>(() => SERVICES.map(() => 0));
  const msgRef = useRef(onMessage);
  msgRef.current = onMessage;

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    // sphere: points on the shell + a denser glowing core
    const P: [number, number, number, number][] = [];
    const N = 220;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.39996;
      P.push([Math.cos(th) * r, y, Math.sin(th) * r, 1]);
    }
    for (let i = 0; i < 90; i++) {
      const th = Math.random() * 6.283;
      const ph = Math.acos(2 * Math.random() - 1);
      const rr = Math.pow(Math.random(), 1.6) * 0.55;
      P.push([rr * Math.sin(ph) * Math.cos(th), rr * Math.cos(ph), rr * Math.sin(ph) * Math.sin(th), 0]);
    }
    const E: [number, number][] = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]);
        if (d < 0.27 && Math.random() < 0.55) E.push([i, j]);
      }

    const nodes = SERVICES.map((s) => ({ ...s, x: 0, y: 0, state: 0, until: 0, parts: [] as Part[] }));
    let SW = 0;
    let SH = 0;
    let cx = 0;
    let cy = 0;
    let R = 0;
    let showNodes = true;

    const layout = () => {
      const r = stage.getBoundingClientRect();
      SW = r.width;
      SH = r.height;
      canvas.width = SW * DPR;
      canvas.height = SH * DPR;
      cx = SW / 2;
      cy = SH / 2;
      R = Math.min(SH * 0.4, SW * 0.2, 200);
      if (SW <= 900) R = Math.min(SH * 0.42, SW * 0.38);
      showNodes = SW > 900;
      for (const side of ["left", "right"] as const) {
        const list = nodes.filter((n) => n.side === side);
        list.forEach((n, i) => {
          n.y = SH * (0.12 + 0.76 * (list.length === 1 ? 0.5 : i / (list.length - 1)));
          n.x = side === "left" ? NODE_W + 4 : SW - NODE_W - 4;
        });
      }
      stage.querySelectorAll<HTMLElement>("[data-node]").forEach((el, i) => (el.style.top = `${nodes[i].y}px`));
    };

    const bez = (n: (typeof nodes)[number], t: number): [number, number] => {
      const ang = Math.atan2(n.y - cy, n.x - cx);
      const ex = cx + Math.cos(ang) * R * 0.92;
      const ey = cy + Math.sin(ang) * R * 0.92;
      const dir = n.side === "left" ? 1 : -1;
      const c1x = n.x + dir * Math.abs(ex - n.x) * 0.55;
      const c2x = ex - dir * 60;
      const u = 1 - t;
      return [
        u * u * u * n.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * ex,
        u * u * u * n.y + 3 * u * u * t * n.y + 3 * u * t * t * ey + t * t * t * ey,
      ];
    };

    let rot = 0;
    let last = performance.now();
    let nextFire = 0;
    let raf = 0;

    const sync = () => setStates(nodes.map((n) => n.state));

    const fire = (now: number) => {
      const idle = nodes.filter((n) => !n.state);
      if (!idle.length) return;
      const n = idle[Math.floor(Math.random() * idle.length)];
      n.state = n.flagship ? 2 : 1;
      n.until = now + rnd(3500, 6500);
      msgRef.current?.(`${n.name} connected to the AlphaNet core.`);
      sync();
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!reduce) rot += dt * 0.00012;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, SW, SH);

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
      g.addColorStop(0, "rgba(140,200,255,0.55)");
      g.addColorStop(0.25, "rgba(47,123,255,0.22)");
      g.addColorStop(1, "rgba(4,7,15,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, 7);
      ctx.fill();

      const cs = Math.cos(rot);
      const sn = Math.sin(rot);
      const ct = Math.cos(0.35);
      const st = Math.sin(0.35);
      const pr = P.map(([x, y, z, shell]) => {
        const X = x * cs + z * sn;
        let Z = -x * sn + z * cs;
        const Y = y * ct - Z * st;
        Z = y * st + Z * ct;
        const s = 1 / (1 + Z * 0.35);
        return [cx + X * R * s, cy + Y * R * s, Z, shell] as const;
      });
      ctx.lineWidth = 0.7;
      for (const [i, j] of E) {
        const a = pr[i];
        const b = pr[j];
        const depth = (2 - (a[2] + b[2]) / 2) / 3;
        ctx.strokeStyle = `rgba(150,195,255,${0.08 + depth * 0.28})`;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      for (const [x, y, z, shell] of pr) {
        const depth = (1.2 - z) / 2.2;
        ctx.fillStyle = shell ? `rgba(215,235,255,${0.35 + depth * 0.6})` : `rgba(190,230,255,${0.5 + Math.random() * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, shell ? 1 + depth * 1.6 : 0.8 + Math.random() * 1.4, 0, 7);
        ctx.fill();
      }
      ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        const a0 = rot * (k % 2 ? -2.4 : 1.8) + k * 2.1;
        ctx.strokeStyle = k === 1 ? "rgba(34,211,238,0.55)" : "rgba(110,160,255,0.4)";
        ctx.beginPath();
        ctx.arc(cx, cy, R * (1.08 + k * 0.05), a0, a0 + 0.6 + k * 0.25);
        ctx.stroke();
      }

      if (showNodes) {
        if (now > nextFire) {
          fire(now);
          nextFire = now + rnd(900, 1800);
        }
        let changed = false;
        for (const n of nodes) {
          if (n.state && now > n.until) {
            n.state = 0;
            changed = true;
          }
          const col = n.state === 2 ? "255,93,108" : n.state === 1 ? "34,211,238" : "120,160,220";
          ctx.strokeStyle = `rgba(${col},${n.state ? 0.55 : 0.18})`;
          ctx.lineWidth = n.state ? 1.6 : 1;
          ctx.beginPath();
          for (let t = 0; t <= 1.001; t += 0.04) {
            const [x, y] = bez(n, t);
            if (t) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
          }
          ctx.stroke();
          if (!reduce) {
            if (n.state && Math.random() < 0.12) n.parts.push({ t: 0, s: rnd(0.006, 0.011), r: rnd(1.6, 3.2) });
            if (!n.state && Math.random() < 0.01) n.parts.push({ t: 0, s: rnd(0.004, 0.007), r: 2.2, dim: true });
          }
          n.parts = n.parts.filter((p) => (p.t += (p.s * dt) / 16) < 1);
          for (const p of n.parts) {
            const [x, y] = bez(n, p.t);
            const pg = ctx.createRadialGradient(x, y, 0, x, y, p.r * 4);
            pg.addColorStop(0, `rgba(${p.dim ? "180,210,255" : col},${p.dim ? 0.55 : 0.75})`);
            pg.addColorStop(1, `rgba(${col},0)`);
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.arc(x, y, p.r * 4, 0, 7);
            ctx.fill();
            ctx.fillStyle = p.dim ? "rgba(220,235,255,.8)" : "rgba(255,255,255,.95)";
            ctx.beginPath();
            ctx.arc(x, y, p.r * 0.6, 0, 7);
            ctx.fill();
          }
        }
        if (changed) sync();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    layout();
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative mt-3 h-[320px] sm:h-[380px] min-[901px]:h-[520px]" aria-label="Our services connected to AlphaNet">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {SERVICES.map((s, i) => {
        const st = states[i];
        const left = s.side === "left";
        return (
          <div
            key={s.name}
            data-node
            className={`absolute hidden w-[300px] -translate-y-1/2 items-center gap-3 min-[901px]:flex ${left ? "left-0 flex-row-reverse text-right" : "right-0"}`}
          >
            <span
              className={`grid h-[34px] w-[34px] flex-none place-items-center rounded-full border transition-all duration-500 ${
                st === 2
                  ? "border-[#ff5d6c] shadow-[0_0_18px_rgba(255,93,108,.7)]"
                  : st === 1
                    ? "border-an-cyan shadow-[0_0_18px_rgba(34,211,238,.7)]"
                    : "border-an-line"
              } bg-[radial-gradient(circle,rgba(34,211,238,.25),rgba(4,7,15,.9)_70%)]`}
            >
              <span
                className={`h-[9px] w-[9px] rounded-full transition-all duration-500 ${
                  st === 2 ? "bg-[#ff5d6c] shadow-[0_0_10px_#ff5d6c]" : st === 1 ? "bg-an-cyan shadow-[0_0_10px_#22d3ee]" : "bg-[#7fa6dd]"
                }`}
              />
            </span>
            <span>
              <span className="font-mono text-[12.5px] font-semibold tracking-[.06em] text-an-navy uppercase">{s.name}</span>
              <br />
              <span
                className={`mt-1.5 inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] tracking-[.08em] uppercase transition-all duration-500 ${
                  st === 2
                    ? "border-[#ff5d6c] bg-[#e0414d] text-white shadow-[0_0_14px_rgba(255,93,108,.55)]"
                    : st === 1
                      ? "border-an-cyan bg-an-cyan text-[#04121a] shadow-[0_0_14px_rgba(34,211,238,.6)]"
                      : "border-an-line text-an-slate"
                }`}
              >
                {st === 2 ? "Flagship" : st === 1 ? "Active" : "Standby"}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
