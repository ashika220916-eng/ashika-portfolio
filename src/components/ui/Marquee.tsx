"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { getScrollVelocity } from "@/lib/velocity";
import { DURATION, EASE, MARQUEE, MEDIA } from "@/motion.config";

type MarqueeProps = {
  children: ReactNode;
  /** 1 = moves left, -1 = moves right. */
  direction?: 1 | -1;
  speed?: number;
  /** Speed & direction react to scroll velocity; skews when fast. */
  velocity?: boolean;
  /** Pause while hovered or focused within. */
  pauseOnHover?: boolean;
  className?: string;
  /** Accessible label for the whole marquee (the duplicate copy is hidden). */
  label?: string;
  /** Optional separately-rendered copy (e.g. with unique ids). Defaults to `children`. */
  duplicate?: ReactNode;
};

/**
 * Infinite marquee driven by the GSAP ticker. The content is rendered twice; the second copy is
 * aria-hidden + inert so assistive tech and keyboard users meet each item once.
 * Reduced motion: static row.
 */
export function Marquee({
  children,
  direction = 1,
  speed = MARQUEE.baseSpeed,
  velocity = false,
  pauseOnHover = false,
  className,
  label,
  duplicate,
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        const el = track.current;
        const host = root.current;
        if (!el || !host) return;

        let x = 0;
        let paused = false;
        let dir: number = direction;
        const skewTo = gsap.quickTo(el, "skewX", { duration: DURATION.fast, ease: EASE.out });

        const tick = (_t: number, deltaMs: number): void => {
          const half = el.scrollWidth / 2;
          if (!half) return;
          const frame = deltaMs / (1000 / 60);
          let v = 0;
          if (velocity) {
            v = getScrollVelocity();
            if (Math.abs(v) > 50) dir = v > 0 ? direction : -direction;
            skewTo(gsap.utils.clamp(-MARQUEE.maxSkew, MARQUEE.maxSkew, v * -MARQUEE.skewFactor * direction));
          }
          if (!paused) {
            x -= (speed + Math.abs(v) * MARQUEE.velocityFactor) * dir * frame;
            x = gsap.utils.wrap(-half, 0, x);
            gsap.set(el, { x });
          }
        };
        gsap.ticker.add(tick);

        const pause = (): void => {
          paused = true;
        };
        const resume = (): void => {
          paused = false;
        };
        if (pauseOnHover) {
          host.addEventListener("pointerenter", pause);
          host.addEventListener("pointerleave", resume);
          host.addEventListener("focusin", pause);
          host.addEventListener("focusout", resume);
        }
        return () => {
          gsap.ticker.remove(tick);
          host.removeEventListener("pointerenter", pause);
          host.removeEventListener("pointerleave", resume);
          host.removeEventListener("focusin", pause);
          host.removeEventListener("focusout", resume);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className ?? ""}`} role={label ? "region" : undefined} aria-label={label}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>
          {duplicate ?? children}
        </div>
      </div>
    </div>
  );
}
