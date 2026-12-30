import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hanging ID-card physics.
 * The card hangs from a "lanyard" attached to the top of its container.
 * Move the pointer near the card: the anchor gets dragged along and the card
 * swings with pendulum physics (spring-damped), like a badge on a lanyard.
 * Drag the card itself and it swings harder; release -> damped oscillation.
 */

type Props = {
  width: number;        // card width px
  height: number;       // card height px (image area)
  className?: string;
  children: React.ReactNode;
};

export default function HangingCard({ width, height, className = "", children }: Props) {
  const reduce = useReducedMotion();

  // anchor = where the lanyard attaches (px, relative to wrapper top-left)
  const anchor = useRef({ x: width / 2, y: 0 });
  const anchorEl = useRef<HTMLDivElement>(null);

  // pendulum state: angle (rad) from vertical, angular velocity
  const angle = useRef(0);
  const vel = useRef(0);
  // card pivot offset from anchor (lanyard length)
  const L = useRef(height * 0.52);

  // pointer influence
  const pointer = useRef({ x: 0, y: 0, active: false, dragging: false });

  const raf = useRef(0);
  const cardEl = useRef<HTMLDivElement>(null);
  const wrapEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;

    const card = cardEl.current;
    const wrap = wrapEl.current;
    if (!card || !wrap) return;

    const GRAVITY = 2600;      // px/s^2 restoring pull
    const DAMPING = 0.985;     // per-frame velocity retention
    const SWAY = 0.00042;      // idle micro-sway amplitude

    let last = performance.now();
    let swayT = Math.random() * 10;

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      swayT += dt;

      const p = pointer.current;
      const wrapRect = wrap.getBoundingClientRect();

      if (p.active) {
        // target anchor: pull the top of the lanyard toward the pointer
        // (clamped so the card never flies off its slot)
        const relX = p.x - wrapRect.left;
        const relY = p.y - wrapRect.top;
        const targetX = Math.max(width * 0.1, Math.min(width * 0.9, relX * 0.38 + width * 0.31));
        const targetY = Math.max(-6, Math.min(46, relY * 0.22));
        anchor.current.x += (targetX - anchor.current.x) * 0.12;
        anchor.current.y += (targetY - anchor.current.y) * 0.12;

        // torque: horizontal offset between pointer and pivot pulls the card
        const pivotX = wrapRect.left + anchor.current.x;
        const pivotY = wrapRect.top + anchor.current.y + L.current;
        const dx = p.x - pivotX;
        const dy = Math.max(60, p.y - pivotY);
        if (!p.dragging) {
          vel.current += (dx / dy) * 14 * dt * 60;
        } else {
          vel.current += (dx / dy) * 34 * dt * 60;
        }
      } else {
        // ease anchor home
        anchor.current.x += (width / 2 - anchor.current.x) * 0.06;
        anchor.current.y += (0 - anchor.current.y) * 0.06;
        // idle sway
        vel.current += Math.sin(swayT * 1.4) * 0.0025;
      }

      // pendulum integration
      const acc = (-GRAVITY / L.current) * Math.sin(angle.current);
      vel.current += acc * dt;
      vel.current *= DAMPING;
      angle.current += vel.current * dt;
      // clamp so it never flips over the top
      angle.current = Math.max(-0.9, Math.min(0.9, angle.current));
      if (Math.abs(angle.current) === 0.9) vel.current *= -0.35;

      // render: rotate card around its top-center pivot
      const deg = (angle.current * 180) / Math.PI;
      card.style.transform = `translateX(${(anchor.current.x - width / 2).toFixed(2)}px) translateY(${(anchor.current.y).toFixed(2)}px) rotate(${deg.toFixed(3)}deg)`;

      // lanyard line: an SVG line from wrapper top to card top
      if (lineRef.current) {
        const ax = anchor.current.x;
        const ay = 4 + anchor.current.y;
        const bx = width / 2 + Math.sin(angle.current) * L.current * 0.0; // pivot stays at card top-center
        lineRef.current.setAttribute("x1", String(ax));
        lineRef.current.setAttribute("y1", String(ay));
        lineRef.current.setAttribute("x2", String(width / 2));
        lineRef.current.setAttribute("y2", String(L.current + 2));
      }

      raf.current = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const inside =
        e.clientX > r.left - 120 && e.clientX < r.right + 120 &&
        e.clientY > r.top - 160 && e.clientY < r.bottom + 160;
      pointer.current.x = e.clientX;
      pointer.current.y = e.clientY;
      pointer.current.active = inside;
    };

    const onDown = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      if (e.clientX > r.left - 10 && e.clientX < r.right + 10 && e.clientY > r.top - 10 && e.clientY < r.bottom + 10) {
        pointer.current.dragging = true;
        pointer.current.active = true;
        pointer.current.x = e.clientX;
        pointer.current.y = e.clientY;
      }
    };
    const onUp = () => { pointer.current.dragging = false; };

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

  const lineRef = useRef<SVGLineElement>(null);

  return (
    <div ref={wrapEl} className={`relative ${className}`} style={{ width, height: height + L.current + 10 }}>
      {/* lanyard */}
      <svg
        className="absolute left-0 top-0 pointer-events-none"
        width={width}
        height={height + L.current + 10}
        aria-hidden
      >
        <defs>
          <linearGradient id="lanyard-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(168 84% 52% / 0.9)" />
            <stop offset="100%" stopColor="hsl(262 90% 68% / 0.8)" />
          </linearGradient>
        </defs>
        <line
          ref={lineRef}
          x1={width / 2} y1={4}
          x2={width / 2} y2={L.current + 2}
          stroke="url(#lanyard-grad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* attachment ring */}
        <circle cx={width / 2} cy={4} r="3.5" fill="none" stroke="hsl(168 84% 52% / 0.7)" strokeWidth="1.5" />
      </svg>

      {/* the card itself */}
      <div
        ref={cardEl}
        className="absolute left-0 will-change-transform"
        style={{
          top: L.current + 6,
          width,
          height,
          transformOrigin: "50% 0%",
          cursor: "grab",
        }}
      >
        {children}
      </div>
    </div>
  );
}
