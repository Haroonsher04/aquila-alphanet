"use client";

import { useEffect, useRef } from "react";

type Trace = { pts: [number, number][]; len: number; t: number; speed: number };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Site-wide animated background for the dark AlphaNet theme: circuit-board traces glowing in from both
 * edges, with light pulses travelling along them. Drawn on one fixed canvas behind the page.
 */
export function CircuitBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let traces: Trace[] = [];
    let raf = 0;

    const build = () => {
      W = canvas.width = window.innerWidth * DPR;
      H = canvas.height = window.innerHeight * DPR;
      const perSide = window.innerWidth < 700 ? 12 : 26;
      traces = [];
      for (const side of [0, 1]) {
        for (let i = 0; i < perSide; i++) {
          const dir = side ? -1 : 1;
          let x = side ? W + 10 : -10;
          let y = rnd(0.05, 0.95) * H;
          const pts: [number, number][] = [[x, y]];
          const segs = 2 + Math.floor(rnd(1, 4));
          for (let s = 0; s < segs; s++) {
            x += dir * rnd(40, 160) * DPR;
            pts.push([x, y]);
            const d = rnd(-1, 1) * rnd(20, 90) * DPR;
            x += dir * Math.abs(d);
            y += d;
            pts.push([x, y]);
          }
          let len = 0;
          for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
          traces.push({ pts, len, t: Math.random(), speed: rnd(0.0006, 0.0018) });
        }
      }
    };

    const pointAt = (tr: Trace, f: number): [number, number] => {
      let d = f * tr.len;
      for (let k = 1; k < tr.pts.length; k++) {
        const [ax, ay] = tr.pts[k - 1];
        const [bx, by] = tr.pts[k];
        const sl = Math.hypot(bx - ax, by - ay);
        if (d <= sl) return [ax + ((bx - ax) * d) / sl, ay + ((by - ay) * d) / sl];
        d -= sl;
      }
      return tr.pts[tr.pts.length - 1];
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const side of [0, 1]) {
        const g = ctx.createRadialGradient(side ? W : 0, H * 0.5, 0, side ? W : 0, H * 0.5, W * 0.38);
        g.addColorStop(0, "rgba(47,123,255,0.30)");
        g.addColorStop(0.5, "rgba(34,211,238,0.06)");
        g.addColorStop(1, "rgba(4,7,15,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.lineWidth = 1.2 * DPR;
      ctx.lineJoin = "round";
      for (const tr of traces) {
        ctx.strokeStyle = "rgba(110,160,255,0.24)";
        ctx.beginPath();
        tr.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        const [ex, ey] = tr.pts[tr.pts.length - 1];
        ctx.fillStyle = "rgba(110,160,255,0.35)";
        ctx.beginPath();
        ctx.arc(ex, ey, 2.4 * DPR, 0, 7);
        ctx.fill();
        if (!reduce) tr.t = (tr.t + tr.speed) % 1;
        const [px, py] = pointAt(tr, tr.t);
        const pg = ctx.createRadialGradient(px, py, 0, px, py, 14 * DPR);
        pg.addColorStop(0, "rgba(34,211,238,0.9)");
        pg.addColorStop(1, "rgba(34,211,238,0)");
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, 14 * DPR, 0, 7);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw();
      else raf = requestAnimationFrame(loop);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());

    build();
    start();
    window.addEventListener("resize", build);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_45%,rgba(4,7,15,.25),rgba(4,7,15,.9)_70%)]"
      />
    </>
  );
}
