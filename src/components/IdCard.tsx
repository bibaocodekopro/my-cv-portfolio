import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hanging ID-card physics — "employee badge on a lanyard", final.
 *
 * z-order trick that makes the connection read as real:
 *   1. rope drawn UNDER the card (svg behind the card div)
 *   2. the rope extends INTO the card, ending at the punched slot
 *   3. the slot is punched with a dark hole + metal eyelet ON the card
 *   4. a metal clip (svg, drawn in a SECOND svg above the card) overlaps
 *      the card edge exactly at the eyelet
 * The card rotates around the eyelet; rope endpoint & clip follow the same
 * angle, so the whole assembly is one rigid pendulum — nothing can detach.
 *
 * Pointer = wind. Grab the card = drag (rope follows pointer). Release =
 * damped swing. Idle = micro sway. prefers-reduced-motion -> static render.
 */

type Props = {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
};

// distance from card top to the CENTER of the punched slot (px)
export const SLOT_OFFSET = 22;

export default function IdCard({ width, height, className = "", children }: Props) {
  const reduce = useReducedMotion();

  const wrapEl = useRef<HTMLDivElement>(null);
  const cardEl = useRef<HTMLDivElement>(null);
  const ropeEl = useRef<SVGLineElement>(null);
  const slotRopeEl = useRef<SVGLineElement>(null);
  const clipEl = useRef<SVGGElement>(null);

  const raf = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const wrap = wrapEl.current;
    const card = cardEl.current;
    if (!wrap || !card) return;

    /* ---------- config ---------- */
    const ROPE = height * 0.3;      // rope length above the card
    const SLOT_Y = ROPE + SLOT_OFFSET;
    const GRAVITY = 3400;           // px/s^2
    const DAMP = 0.986;             // per-frame damping
    const MAX_ANGLE = 0.5;          // ~28deg

    const s = {
      a: 0, v: 0,
      drag: { on: false, x: 0 },
      wind: { x: 0, active: false },
      t: Math.random() * 20,
      last: 0,
    };

    const step = (now: number) => {
      const dt = Math.min((now - (s.last || now)) / 1000, 0.033);
      s.last = now;
      s.t += dt;

      const rect = wrap.getBoundingClientRect();
      const ceilX = rect.left + width / 2;

      if (s.drag.on) {
        // rope springs toward the pointer's horizontal position
        const dx = s.drag.x - ceilX;
        const dy = Math.max(60, ROPE + SLOT_OFFSET);
        const target = Math.atan2(dx, dy) * 0.85;
        s.v += (target - s.a) * 26 * dt;
      } else if (s.wind.active) {
        s.v += s.wind.x * 0.0024;                       // wind
        s.v += Math.sin(s.t * 1.6) * 0.0012;            // breath while hovered
      } else {
        s.v += Math.sin(s.t * 1.25) * 0.0022;           // idle sway
      }

      // integrate
      s.v += (-(GRAVITY / ROPE) * Math.sin(s.a)) * dt;
      s.v *= DAMP;
      s.a += s.v * dt;
      s.a = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, s.a));
      if (Math.abs(s.a) === MAX_ANGLE) s.v *= -0.4;

      /* ---------- render: everything derives from ONE angle ---------- */
      const px = Math.sin(s.a) * ROPE;
      const py = Math.cos(s.a) * ROPE;
      const deg = (s.a * 180) / Math.PI;

      // card rotates around the rope-end (eyelet point)
      card.style.transform =
        `translate(${px.toFixed(2)}px, ${(py - ROPE).toFixed(2)}px) rotate(${deg.toFixed(3)}deg)`;
      card.style.filter = `drop-shadow(${(-deg * 0.55).toFixed(1)}px 16px 22px rgb(0 0 0 / 0.5))`;

      // rope end always sits at the slot center; both layers move together
      if (ropeEl.current) {
        ropeEl.current.setAttribute("x1", String(width / 2));
        ropeEl.current.setAttribute("y1", "0");
        ropeEl.current.setAttribute("x2", String((width / 2 + px).toFixed(2)));
        ropeEl.current.setAttribute("y2", (SLOT_Y - ROPE + py).toFixed(2));
      }
      // the in-slot segment: keep it vertical-ish, ending inside the hole
      if (slotRopeEl.current) {
        slotRopeEl.current.setAttribute("x1", String((width / 2 + px).toFixed(2)));
        slotRopeEl.current.setAttribute("y1", String((py - ROPE + 4).toFixed(2)));
        slotRopeEl.current.setAttribute("x2", String((width / 2 + px).toFixed(2)));
        slotRopeEl.current.setAttribute("y2", (SLOT_Y - ROPE + py + 2).toFixed(2));
      }
      // clip rides ON TOP of the card, pinned at the eyelet
      if (clipEl.current) {
        clipEl.current.setAttribute(
          "transform",
          `translate(${px.toFixed(2)}, ${(SLOT_Y - ROPE + py).toFixed(2)}) rotate(${deg.toFixed(2)})`
        );
      }

      raf.current = requestAnimationFrame(step);
    };

    /* ---------- pointer handling ---------- */
    let lastX: number | null = null;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const inside =
        e.clientX > r.left - 150 && e.clientX < r.right + 150 &&
        e.clientY > r.top - 160 && e.clientY < r.bottom + 150;
      s.wind.active = inside;
      if (inside) {
        const dx = lastX === null ? 0 : e.clientX - lastX;
        lastX = e.clientX;
        s.wind.x = s.wind.x * 0.82 + dx * 0.18;
      } else {
        lastX = null;
        s.wind.x *= 0.9;
      }
      if (s.drag.on) s.drag.x = e.clientX;
    };

    const onDown = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const pad = 12;
      if (
        e.clientX > r.left - pad && e.clientX < r.right + pad &&
        e.clientY > r.top - pad && e.clientY < r.bottom + pad
      ) {
        s.drag.on = true;
        s.drag.x = e.clientX;
        s.wind.x = 0;
        card.style.cursor = "grabbing";
      }
    };
    const onUp = () => {
      s.drag.on = false;
      if (card) card.style.cursor = "grab";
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
    return (
      <div className={`relative ${className}`} style={{ width, height: height + 40 }}>
        <svg aria-hidden className="absolute left-0 top-0 pointer-events-none overflow-visible" width={width} height={height + 40}>
          <line x1={width / 2} y1={0} x2={width / 2} y2={40 + SLOT_OFFSET} stroke="hsl(200 85% 60% / 0.8)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="absolute left-0" style={{ top: 40, width, height }}>{children}</div>
      </div>
    );
  }

  const wrapH = height + height * 0.3 + 10;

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

      {/* 1) rope layer — behind the card, so it can disappear INTO the slot */}
      <svg
        aria-hidden
        className="absolute left-0 top-0 pointer-events-none overflow-visible z-0"
        width={width}
        height={wrapH}
      >
        <defs>
          <linearGradient
            id="rope-grad"
            gradientUnits="userSpaceOnUse"
            x1={width / 2}
            y1={0}
            x2={width / 2}
            y2={height * 0.3 + SLOT_OFFSET}
          >
            <stop offset="0%" stopColor="hsl(168 84% 55% / 0.95)" />
            <stop offset="100%" stopColor="hsl(262 90% 70% / 0.95)" />
          </linearGradient>
        </defs>
        <line
          ref={ropeEl}
          x1={width / 2} y1={0}
          x2={width / 2} y2={height * 0.3 + SLOT_OFFSET}
          stroke="url(#rope-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* 2) the card — punched slot renders a HOLE (dark) over the rope */}
      <div
        ref={cardEl}
        className="absolute left-0 z-10 will-change-transform"
        style={{
          top: height * 0.3,
          width,
          height,
          transformOrigin: `50% ${SLOT_OFFSET}px`,
          cursor: "grab",
        }}
      >
        {children}
      </div>

      {/* 3) clip layer — above the card, pinned at the eyelet.
          The in-slot rope segment is drawn HERE (clipped to the slot's
          rounded-rect) so it visually passes through the hole: the card's
          opaque face hides the rest of the rope; only the part inside the
          punched slot is visible on top of the card. */}
      <svg
        aria-hidden
        className="absolute left-0 top-0 pointer-events-none overflow-visible z-20"
        width={width}
        height={wrapH}
      >
        <defs>
          <clipPath id="slot-clip">
            <rect
              x={width / 2 - 26}
              y={height * 0.3 + SLOT_OFFSET - 8}
              width={52}
              height={16}
              rx={8}
            />
          </clipPath>
        </defs>
        {/* rope segment visible through the slot (clipped) */}
        <line
          ref={slotRopeEl}
          x1={width / 2} y1={0}
          x2={width / 2} y2={height * 0.3 + SLOT_OFFSET + 2}
          stroke="url(#rope-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          clipPath="url(#slot-clip)"
        />
        <g ref={clipEl} transform={`translate(0, ${height * 0.3 + SLOT_OFFSET})`}>
          {/* swivel hook — bright so it reads against the dark card */}
          <path
            d="M -6 -11 L 6 -11 L 4.5 -1 L -4.5 -1 Z"
            fill="hsl(220 16% 32%)"
            stroke="hsl(262 90% 75% / 0.95)"
            strokeWidth="1.4"
          />
          <circle r="5.2" fill="hsl(222 20% 14%)" stroke="hsl(262 90% 72% / 0.95)" strokeWidth="2.2" />
          <circle r="1.6" fill="hsl(168 84% 62% / 1)" />
        </g>
      </svg>
    </div>
  );
}
