import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hero backdrop — "wow" layer.
 *
 * Layers, back to front:
 *  1. base wash           — deep radial tint (teal → violet)
 *  2. rotating aurora     — 3 conic-gradient discs, blurred, screen-blended
 *  3. prism beam          — hard diagonal light sweep
 *  4. orbit rings         — dashed SVG circles, slow counter-rotation
 *  5. canvas flow field   — particles advected by a sine flow field, plotted
 *                           with additive blending + fading trails, repelled
 *                           by the pointer and connected by proximity lines
 *  6. halftone + grid     — print-zine texture
 *  7. giant outline word  — "BAO" watermark behind everything
 *
 * Theme-aware (html.light), reduced-motion safe (one static frame),
 * pauses when the tab is hidden or the hero is off-screen.
 */

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const PALETTE_DARK = ["168 84% 52%", "262 90% 68%", "330 84% 64%", "32 96% 64%"];
const PALETTE_LIGHT = ["168 72% 32%", "262 72% 46%", "330 68% 48%", "30 82% 42%"];

type P = {
  x: number; y: number; vx: number; vy: number;
  r: number; c: number; a: number; seed: number;
};

export default function HeroBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0, h = 0;
    let dpr = 1;
    let pts: P[] = [];
    let t = 0;
    let visible = true;
    let light = document.documentElement.classList.contains("light");
    let palette = light ? PALETTE_LIGHT : PALETTE_DARK;

    const pointer = { x: -9999, y: -9999 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const spawn = (): P => ({
      x: rand(0, w),
      y: rand(0, h),
      vx: 0, vy: 0,
      r: rand(0.7, 2.4),
      c: Math.floor(rand(0, 4)),
      a: rand(0.34, 0.95),
      seed: rand(0, Math.PI * 2),
    });

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = clamp(window.devicePixelRatio || 1, 1, 1.35);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = clamp(Math.round((w * h) / 7000), 70, 190);
      if (pts.length > target) pts.length = target;
      while (pts.length < target) pts.push(spawn());
    };

    const flowAngle = (x: number, y: number, time: number) => {
      const s = 0.0017;
      return (
        Math.sin(x * s + time * 0.33) * 1.55 +
        Math.cos(y * s * 1.25 - time * 0.26) * 1.25 +
        Math.sin((x + y) * s * 0.62 + time * 0.17) * 0.85
      );
    };

    /** draw one frame; `dt` in "frames" (1 = normal step) */
    const draw = (dt: number, animate: boolean) => {
      if (animate) t += 0.016;

      // fade previous frame → trails (destination-out keeps canvas transparent
      // so the CSS aurora layers underneath stay visible)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${light ? 0.16 : 0.085})`;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = light ? "source-over" : "lighter";

      // ---- advect ----
      for (const p of pts) {
        const ang = flowAngle(p.x, p.y, t);
        const speed = 0.85;
        let fx = Math.cos(ang) * speed;
        let fy = Math.sin(ang) * speed;

        // slow drift so the field never looks static
        fx += Math.sin(t * 0.5 + p.seed) * 0.25;
        fy += Math.cos(t * 0.41 + p.seed * 1.3) * 0.25;

        // pointer repulsion (push away, then ease back)
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 190 * 190) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 190) * 2.6;
          fx += (dx / d) * f;
          fy += (dy / d) * f;
        }

        p.vx = p.vx * 0.9 + fx * 0.1;
        p.vy = p.vy * 0.9 + fy * 0.1;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // wrap
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      }

      // ---- proximity lines ----
      const LINK = 118;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const al = (1 - Math.sqrt(d2) / LINK) * (light ? 0.16 : 0.2);
          ctx.strokeStyle = `hsl(${palette[a.c]} / ${al})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // ---- dots ----
      for (const p of pts) {
        const pulse = 0.75 + Math.sin(t * 1.4 + p.seed) * 0.25;
        ctx.beginPath();
        ctx.fillStyle = `hsl(${palette[p.c]} / ${(p.a * pulse).toFixed(3)})`;
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fill();

        // halo on the brightest ones
        if (p.r > 1.5) {
          ctx.beginPath();
          ctx.fillStyle = `hsl(${palette[p.c]} / 0.07)`;
          ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ---- cursor spotlight ----
      if (pointer.x > -9000) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
        g.addColorStop(0, `hsl(168 84% 60% / ${light ? 0.1 : 0.16})`);
        g.addColorStop(0.5, `hsl(262 90% 68% / ${light ? 0.05 : 0.07})`);
        g.addColorStop(1, "hsl(262 90% 68% / 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    /* ---------- loop ---------- */
    const loop = () => {
      if (visible && !document.hidden) draw(1, true);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        // static field: a few frames without motion so trails settle
        t = 1.2;
        for (let i = 0; i < 6; i++) draw(1, false);
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    /* ---------- listeners ---------- */
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const inHero = e.clientY >= r.top - 120 && e.clientY <= r.bottom + 120;
      if (inHero) {
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
      } else {
        pointer.x = -9999;
        pointer.y = -9999;
      }
    };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };

    const ro = new ResizeObserver(() => { resize(); if (reduce) start(); });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const mo = new MutationObserver(() => {
      const nowLight = document.documentElement.classList.contains("light");
      if (nowLight !== light) {
        light = nowLight;
        palette = light ? PALETTE_LIGHT : PALETTE_DARK;
        ctx.clearRect(0, 0, w, h);
        if (reduce) start();
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    resize();
    start();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* 1) base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 700px at 84% -12%, hsl(262 90% 62% / 0.26), transparent 62%)," +
            "radial-gradient(1000px 620px at -10% 12%, hsl(168 84% 45% / 0.2), transparent 60%)," +
            "radial-gradient(900px 700px at 55% 118%, hsl(330 84% 62% / 0.14), transparent 66%)",
        }}
      />

      {/* 2) rotating aurora discs (conic + heavy blur = soft chromatic swirl) */}
      <div className="hb-aurora absolute -top-[40%] left-[52%] h-[1180px] w-[1180px] opacity-[.5] animate-spin-slow"
        style={{
          background:
            "conic-gradient(from 210deg, transparent 0 12%, hsl(168 84% 52% / .55) 22%, transparent 36%, hsl(262 90% 68% / .6) 52%, transparent 66%, hsl(330 84% 64% / .5) 78%, transparent 92%)",
          borderRadius: "50%",
          filter: "blur(90px)",
          mixBlendMode: "screen",
          maskImage: "radial-gradient(closest-side, transparent 38%, black 52%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(closest-side, transparent 38%, black 52%, transparent 80%)",
        }}
      />
      <div className="hb-aurora absolute -bottom-[42%] left-[-16%] h-[1050px] w-[1050px] opacity-50 animate-spin-slow"
        style={{
          animationDirection: "reverse",
          animationDuration: "34s",
          background:
            "conic-gradient(from 40deg, transparent 0 18%, hsl(32 96% 64% / .45) 28%, transparent 42%, hsl(168 84% 52% / .55) 60%, transparent 74%, hsl(262 90% 68% / .5) 86%, transparent 98%)",
          borderRadius: "50%",
          filter: "blur(110px)",
          mixBlendMode: "screen",
          maskImage: "radial-gradient(closest-side, transparent 30%, black 46%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(closest-side, transparent 30%, black 46%, transparent 78%)",
        }}
      />

      {/* 3) prism beam — soft diagonal light sweep (kept off the text column) */}
      <div
        className="absolute -top-[30%] left-[66%] h-[190%] w-[34%] -rotate-[24deg] blur-[3px] animate-beam"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, hsl(262 90% 78% / .12) 20%, hsl(190 90% 78% / .16) 36%, hsl(0 0% 100% / .16) 48%, hsl(168 84% 70% / .14) 60%, transparent 84%)",
          mixBlendMode: "screen",
        }}
      />

      {/* 4) orbit rings (dashed, slow counter-rotation) */}
      <svg className="absolute left-1/2 top-[4%] h-[min(1240px,120vw)] w-[min(1240px,120vw)] -translate-x-1/2 opacity-90 animate-spin-slow"
        viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="286" stroke="hsl(168 84% 62% / .38)" strokeWidth="1.2" strokeDasharray="2 10" />
        <circle cx="300" cy="300" r="228" stroke="hsl(262 90% 74% / .34)" strokeWidth="1.4" strokeDasharray="46 18" />
        <circle cx="300" cy="300" r="170" stroke="hsl(330 84% 70% / .3)" strokeWidth="1.2" strokeDasharray="1 14" />
      </svg>

      {/* 5) canvas flow field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 6) halftone corner + grid */}
      <div
        className="absolute -top-10 right-[-70px] h-[340px] w-[470px] opacity-[0.2]"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--foreground)) 1.15px, transparent 1.7px)",
          backgroundSize: "13px 13px",
          maskImage: "radial-gradient(240px 190px at 72% 22%, black, transparent 76%)",
          WebkitMaskImage: "radial-gradient(240px 190px at 72% 22%, black, transparent 76%)",
          transform: "rotate(-6deg)",
        }}
      />
      <div
        className="absolute -bottom-16 left-[-50px] h-[300px] w-[420px] opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--foreground)) 1.1px, transparent 1.6px)",
          backgroundSize: "12px 12px",
          maskImage: "radial-gradient(210px 160px at 32% 60%, black, transparent 74%)",
          WebkitMaskImage: "radial-gradient(210px 160px at 32% 60%, black, transparent 74%)",
          transform: "rotate(8deg)",
        }}
      />
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_78%_62%_at_50%_6%,black,transparent)] opacity-60" />

      {/* 7) vertical wordmark along the right edge (zine spine vibe) */}
      <div
        className="absolute right-[1.2vw] top-1/2 hidden -translate-y-1/2 select-none font-mono text-[11px] font-semibold uppercase tracking-[0.55em] text-foreground/25 lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Bao / dev — 2026 &nbsp;·&nbsp; HCMC
      </div>

      {/* 8) text-side scrim: keeps the copy crisp while the effects stay loud elsewhere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, hsl(var(--background) / .9) 0%, hsl(var(--background) / .72) 28%, hsl(var(--background) / .34) 48%, transparent 62%)",
        }}
      />

      {/* 9) giant outline wordmark — above the scrim so it reads as a real layer */}
      <div
        className="absolute -right-[6vw] top-[6vh] hidden select-none font-display text-[26vw] font-black leading-none tracking-[-.07em] text-transparent opacity-[.16] lg:block"
        style={{ WebkitTextStroke: "2px hsl(var(--foreground) / .95)" }}
      >
        BAO
      </div>

      {/* 10) vertical spine text */}
      <div
        className="absolute right-[1.2vw] top-1/2 hidden -translate-y-1/2 select-none font-mono text-[11px] font-semibold uppercase tracking-[0.55em] text-foreground/30 lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Bao / dev — 2026 &nbsp;·&nbsp; HCMC
      </div>

      {/* scanline shimmer */}
      <div
        className="absolute inset-0 opacity-[.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, hsl(0 0% 100% / .5) 0 1px, transparent 1px 4px)",
        }}
      />
    </div>
  );
}
