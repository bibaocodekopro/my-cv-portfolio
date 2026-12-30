import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hanging ID-card — v4 "real lanyard".
 *
 * Physics: double-pendulum.
 *   link 1 — woven strap, ceiling → slot point S (angle a, elastic length L)
 *   link 2 — card dangles from S as its own pendulum (absolute angle th),
 *            driven by gravity + pivot acceleration → natural lag & whip.
 * Drag moves S toward the pointer (both axes, elastic strap stretch).
 * Release → swing + overshoot + wobble. Idle → multi-frequency sway.
 *
 * Visuals: flat woven lanyard strap (SVG pattern: dark weave + teal/violet
 * threads, edge underlay, center sheen) with catenary sag when slow and
 * taut when fast. Chrome swivel clip at S. Rope passes through the punched
 * slot via a clipped segment whose clip window rotates with the card.
 *
 * z-layers: strap (z-0, behind card) → card (z-10) → slot-strap + clip (z-20).
 */

type Props = {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
};

// distance from card top to the CENTER of the punched slot (px)
export const SLOT_OFFSET = 22;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export default function IdCard({ width, height, className = "", children }: Props) {
  const reduce = useReducedMotion();

  const wrapEl = useRef<HTMLDivElement>(null);
  const cardEl = useRef<HTMLDivElement>(null);
  const strapEl = useRef<SVGPathElement>(null);
  const sheenEl = useRef<SVGPathElement>(null);
  const slotStrapEl = useRef<SVGPathElement>(null);
  const slotClipG = useRef<SVGGElement>(null);
  const clipEl = useRef<SVGGElement>(null);

  const raf = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const wrap = wrapEl.current;
    const card = cardEl.current;
    if (!wrap || !card) return;

    /* ---------- config ---------- */
    const L0 = height * 0.3;          // strap rest length
    const LC = height * 0.42;         // card COM below slot
    const G = 4200;                   // px/s^2
    const MAX_A = 0.62;               // strap angle limit (~35deg)
    const MAX_TH = 0.95;              // card absolute angle limit

    const s = {
      a: 0, va: 0,            // strap pendulum
      th: 0, vth: 0,          // card absolute pendulum
      L: L0, vL: 0,           // elastic strap length
      drag: { on: false },
      ptr: { x: 0, y: 0 },
      wind: 0,
      t: Math.random() * 20,
      last: 0,
      prevS: { x: 0, y: 0, vx: 0, vy: 0, init: false },
    };

    const step = (now: number) => {
      const dt = clamp((now - (s.last || now)) / 1000, 0.001, 0.033);
      s.last = now;
      s.t += dt;

      const rect = wrap.getBoundingClientRect();
      const Ax = rect.left + width / 2;
      const Ay = rect.top;

      /* ---------- forces ---------- */
      if (s.drag.on) {
        const dx = s.ptr.x - Ax;
        const dy = Math.max(30, s.ptr.y - Ay);
        const at = Math.atan2(dx, dy);
        const Lt = clamp(Math.hypot(dx, dy), L0 * 0.7, L0 * 1.22);
        s.va += (at - s.a) * 30 * dt;
        s.vL += (Lt - s.L) * 18 * dt;
        s.vth += (s.a - s.th) * 14 * dt;      // card dangles under hand
      } else {
        s.va += s.wind * 0.0032;              // wind pushes strap
        s.vth += s.wind * 0.0016;             // ...and excites the card
        if (!s.wind) {
          // idle micro-sway: ONE shared driver, in phase → strap & card stay aligned
          const idle = Math.sin(s.t * 1.05) * 0.0016 + Math.sin(s.t * 0.47 + 2) * 0.0009;
          s.va += idle;
          s.vth += idle * 0.6;
        }
      }

      /* ---------- integrate strap ---------- */
      s.va += -(G / L0) * Math.sin(s.a) * dt;
      s.va *= 0.988;
      s.a = clamp(s.a + s.va * dt, -MAX_A, MAX_A);
      if (Math.abs(s.a) === MAX_A) s.va *= -0.35;

      s.vL += -(90 * (s.L - L0)) * dt;        // elastic stretch spring
      s.vL *= 0.92;
      s.L = clamp(s.L + s.vL * dt, L0 * 0.7, L0 * 1.25);

      /* ---------- integrate card (pendulum around moving pivot S) ---------- */
      const rx = Math.sin(s.a) * s.L;         // S relative to ceiling, x
      const ry = Math.cos(s.a) * s.L;         // S relative to ceiling, y
      const Sx = Ax + rx;
      const Sy = Ay + ry;

      if (!s.prevS.init) {
        s.prevS.x = Sx; s.prevS.y = Sy; s.prevS.init = true;
      }
      const pvx = (Sx - s.prevS.x) / dt;
      const pvy = (Sy - s.prevS.y) / dt;
      const axS = clamp((pvx - s.prevS.vx) / dt, -20000, 20000);
      const ayS = clamp((pvy - s.prevS.vy) / dt, -20000, 20000);
      s.prevS.x = Sx; s.prevS.y = Sy; s.prevS.vx = pvx; s.prevS.vy = pvy;

      s.vth +=
        (-(G / LC) * Math.sin(s.th) -
          ((axS * Math.cos(s.th) - ayS * Math.sin(s.th)) / LC) * 0.35 +
          6.5 * (s.a - s.th)) * dt;   // align spring: card hangs along the strap at rest
      s.vth *= 0.986;
      s.th = clamp(s.th + s.vth * dt, -MAX_TH, MAX_TH);
      if (Math.abs(s.th) === MAX_TH) s.vth *= -0.4;

      /* ---------- render ---------- */
      const thDeg = ((s.th * 180) / Math.PI).toFixed(2);
      const aDeg = ((s.a * 180) / Math.PI).toFixed(2);

      // card: slot center pinned at S, rotated by absolute card angle
      card.style.transform =
        `translate(${(rx - 0).toFixed(2)}px, ${(ry - L0).toFixed(2)}px) rotate(${thDeg}deg)`;
      card.style.filter =
        `drop-shadow(${(-s.th * 6).toFixed(1)}px 16px 22px rgb(8 10 20 / 0.45))`;

      // strap: ceiling → S, catenary sag when slow, taut when fast
      const speed = Math.abs(s.va) * L0 + Math.abs(s.vL);
      const sag = 9 * Math.max(0, 1 - speed / 500);
      const mx = width / 2 + rx / 2 - s.va * 3.5;
      const my = ry / 2 + sag;
      const d = `M ${width / 2} 0 Q ${mx.toFixed(2)} ${my.toFixed(2)} ${(width / 2 + rx).toFixed(2)} ${ry.toFixed(2)}`;
      strapEl.current?.setAttribute("d", d);
      sheenEl.current?.setAttribute("d", d);

      // in-slot strap segment: from card top edge down THROUGH the hole to the ferrule
      const ux = Math.sin(s.a);
      const uy = Math.cos(s.a);
      const sx = width / 2 + rx;
      const sy = ry;
      slotStrapEl.current?.setAttribute(
        "d",
        `M ${(sx - ux * (SLOT_OFFSET + 6)).toFixed(2)} ${(sy - uy * (SLOT_OFFSET + 6)).toFixed(2)} L ${(sx + ux * 9).toFixed(2)} ${(sy + uy * 9).toFixed(2)}`
      );
      // slot clip window rides with the CARD (rotates by th)
      if (slotClipG.current) {
        slotClipG.current.setAttribute(
          "transform",
          `translate(${sx.toFixed(2)}, ${sy.toFixed(2)}) rotate(${thDeg})`
        );
      }
      // chrome clip rides at S, aligned with strap direction
      clipEl.current?.setAttribute(
        "transform",
        `translate(${sx.toFixed(2)}, ${sy.toFixed(2)}) rotate(${aDeg})`
      );

      raf.current = requestAnimationFrame(step);
    };

    /* ---------- pointer ---------- */
    let lastX: number | null = null;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const inside =
        e.clientX > r.left - 200 && e.clientX < r.right + 200 &&
        e.clientY > r.top - 180 && e.clientY < r.bottom + 200;
      if (inside) {
        const dx = lastX === null ? 0 : e.clientX - lastX;
        s.wind = s.wind * 0.82 + dx * 0.18;
      } else {
        s.wind *= 0.85;
      }
      lastX = e.clientX;
      if (s.drag.on) {
        s.ptr.x = e.clientX;
        s.ptr.y = e.clientY;
      }
    };

    const onDown = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const pad = 12;
      if (
        e.clientX > r.left - pad && e.clientX < r.right + pad &&
        e.clientY > r.top - pad && e.clientY < r.bottom + pad
      ) {
        s.drag.on = true;
        s.ptr.x = e.clientX;
        s.ptr.y = e.clientY;
        s.wind = 0;
        card.style.cursor = "grabbing";
      }
    };
    const onUp = () => {
      if (s.drag.on) {
        s.drag.on = false;
        s.vth += s.wind * 0.004;      // release flick
        card.style.cursor = "grab";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    raf.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [reduce, width, height]);

  /* ---------- static render for reduced motion ---------- */
  if (reduce) {
    const rx = width / 2;
    const ry = height * 0.3;
    return (
      <div className={`relative ${className}`} style={{ width, height: height + ry + 10 }}>
        <svg aria-hidden className="absolute left-0 top-0 pointer-events-none overflow-visible z-0" width={width} height={height + ry + 10}>
          <defs>
            <pattern id="weave-s" width="9" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
              <rect width="9" height="7" fill="hsl(230 24% 13%)" />
              <rect width="4.5" height="7" fill="hsl(232 22% 17%)" />
              <rect y="1.1" width="9" height="1.3" fill="hsl(168 84% 52% / 0.55)" />
              <rect y="4.4" width="9" height="1.3" fill="hsl(262 90% 70% / 0.45)" />
            </pattern>
          </defs>
          <path d={`M ${rx} 0 L ${rx} ${ry}`} stroke="hsl(230 25% 6%)" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d={`M ${rx} 0 L ${rx} ${ry}`} stroke="url(#weave-s)" strokeWidth="9.5" strokeLinecap="round" fill="none" />
        </svg>
        <div className="absolute left-0 z-10" style={{ top: ry - SLOT_OFFSET, width, height }}>{children}</div>
        <svg aria-hidden className="absolute left-0 top-0 pointer-events-none overflow-visible z-20" width={width} height={height + ry + 10}>
          <g transform={`translate(${rx}, ${ry})`}>
            <rect x={-6.5} y={-14} width={13} height={13} rx={2.5} fill="#aeb7c4" stroke="hsl(228 20% 30%)" strokeWidth="1" />
            <rect x={-9} y={-3.5} width={18} height={10} rx={5} fill="#dfe5ec" stroke="hsl(228 20% 30%)" strokeWidth="1" />
            <circle cy={9.5} r={4.4} fill="none" stroke="#aeb7c4" strokeWidth="2.6" />
          </g>
        </svg>
      </div>
    );
  }

  const ROPE = height * 0.3;
  const wrapH = height + ROPE + 14;

  return (
    <div
      ref={wrapEl}
      className={`relative select-none ${className}`}
      style={{ width, height: wrapH }}
    >
      {/* ceiling mount */}
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 -top-1.5 w-14 h-2.5 rounded-full bg-border border border-border/60 z-0"
      />

      {/* 1) woven strap — behind the card */}
      <svg
        aria-hidden
        className="absolute left-0 top-0 pointer-events-none overflow-visible z-0"
        width={width}
        height={wrapH}
      >
        <defs>
          <pattern id="weave" width="9" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
            <rect width="9" height="7" fill="hsl(230 24% 13%)" />
            <rect width="4.5" height="7" fill="hsl(232 22% 17%)" />
            <rect y="1.1" width="9" height="1.3" fill="hsl(168 84% 52% / 0.55)" />
            <rect y="4.4" width="9" height="1.3" fill="hsl(262 90% 70% / 0.45)" />
          </pattern>
        </defs>
        {/* edge underlay */}
        <path
          ref={strapEl}
          d={`M ${width / 2} 0 L ${width / 2} ${ROPE}`}
          fill="none"
          stroke="hsl(230 25% 6%)"
          strokeWidth="11.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${width / 2} 0 L ${width / 2} ${ROPE}`}
          fill="none"
          stroke="url(#weave)"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        {/* center sheen */}
        <path
          ref={sheenEl}
          d={`M ${width / 2} 0 L ${width / 2} ${ROPE}`}
          fill="none"
          stroke="hsl(0 0% 100% / 0.16)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* 2) the card */}
      <div
        ref={cardEl}
        className="absolute left-0 z-10 will-change-transform"
        style={{
          top: ROPE - SLOT_OFFSET,
          width,
          height,
          transformOrigin: `50% ${SLOT_OFFSET}px`,
          cursor: "grab",
        }}
      >
        {children}
      </div>

      {/* 3) through-slot strap + chrome clip — above the card */}
      <svg
        aria-hidden
        className="absolute left-0 top-0 pointer-events-none overflow-visible z-20"
        width={width}
        height={wrapH}
      >
        <defs>
          <clipPath id="slot-clip">
            <g ref={slotClipG} transform={`translate(${width / 2}, ${ROPE})`}>
              <rect x={-30} y={-SLOT_OFFSET - 8} width={60} height={SLOT_OFFSET + 8 + 9} rx={8} />
            </g>
          </clipPath>
          <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f2f5f9" />
            <stop offset="45%" stopColor="#aeb7c4" />
            <stop offset="70%" stopColor="#e6ebf1" />
            <stop offset="100%" stopColor="#7c8695" />
          </linearGradient>
        </defs>
        <path
          ref={slotStrapEl}
          d={`M ${width / 2} ${ROPE - SLOT_OFFSET - 6} L ${width / 2} ${ROPE + 9}`}
          fill="none"
          stroke="url(#weave)"
          strokeWidth="9.5"
          strokeLinecap="round"
          clipPath="url(#slot-clip)"
        />
        <g ref={clipEl} transform={`translate(${width / 2}, ${ROPE})`}>
          {/* strap tail through the clip (loop reads: strap enters ferrule, comes out below) */}
          <path d="M -4.5 -12 L -4.5 10" stroke="url(#weave)" strokeWidth="7.5" strokeLinecap="butt" fill="none" opacity="0.9" />
          {/* swivel hook: bar + hook nose + eye (all one rigid piece) */}
          <rect x={-6.5} y={-14} width={13} height={13} rx={2.5} fill="url(#chrome)" stroke="hsl(228 20% 28%)" strokeWidth="1" />
          <rect x={-9} y={-3.5} width={18} height={10} rx={5} fill="url(#chrome)" stroke="hsl(228 20% 28%)" strokeWidth="1" />
          <rect x={-6} y={-1} width={12} height={5} rx={2.5} fill="hsl(228 20% 22% / 0.55)" />
          <circle cy={9.5} r={4.4} fill="none" stroke="url(#chrome)" strokeWidth="2.6" />
          <circle cy={9.5} r={1.3} fill="hsl(168 84% 60%)" />
        </g>
      </svg>
    </div>
  );
}
