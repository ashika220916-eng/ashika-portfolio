"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAGNETIC, MEDIA, QUICK_TO } from "@/motion.config";

type MagneticProps = {
  children: ReactNode;
  /** Fraction of cursor offset to follow. */
  strength?: number;
  className?: string;
};

/** Drifts its child toward the cursor when the cursor is within MAGNETIC.radius. Desktop + motion only. */
export function Magnetic({ children, strength = MAGNETIC.strength, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const el = ref.current;
        if (!el) return;
        const xTo = gsap.quickTo(el, "x", QUICK_TO.magnetic);
        const yTo = gsap.quickTo(el, "y", QUICK_TO.magnetic);

        const onMove = (e: PointerEvent): void => {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2 - Number(gsap.getProperty(el, "x"));
          const cy = rect.top + rect.height / 2 - Number(gsap.getProperty(el, "y"));
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const reach = Math.max(rect.width, rect.height) / 2 + MAGNETIC.radius;
          if (Math.hypot(dx, dy) < reach) {
            xTo(dx * strength);
            yTo(dy * strength);
          } else {
            xTo(0);
            yTo(0);
          }
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className ?? ""}`}>
      {children}
    </span>
  );
}
