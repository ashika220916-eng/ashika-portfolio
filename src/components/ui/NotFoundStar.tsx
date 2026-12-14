"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA } from "@/motion.config";

/** Idle spin period (s), and how the star reacts when the cursor is near. */
const STAR = { spinSeconds: 12, nearScale: 1.25, nearSpeed: 6, nearRadius: 2 } as const;

/** The ✳ in "4✳4": spins slowly and looks toward the cursor (playful 404). */
export function NotFoundStar() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        const el = ref.current;
        if (!el) return;
        const spin = gsap.to(el, { rotation: "+=360", duration: STAR.spinSeconds, ease: "none", repeat: -1 });
        const onMove = (e: PointerEvent): void => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const near = Math.hypot(dx, dy) < r.width * STAR.nearRadius;
          gsap.to(el, { scale: near ? STAR.nearScale : 1, duration: DURATION.base, ease: EASE.out, overwrite: "auto" });
          spin.timeScale(near ? STAR.nearSpeed : 1);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} aria-hidden="true" className="mx-[0.05em] inline-block leading-none">
      ✳
    </span>
  );
}
