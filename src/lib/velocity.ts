"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MARQUEE } from "@/motion.config";

/**
 * One shared, smoothed scroll-velocity reading (px/s) for velocity-reactive effects
 * (marquees, the rotating ✳). Lazily creates a single page-wide ScrollTrigger.
 */
let velocity = 0;
let started = false;

function ensureTracker(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      velocity = self.getVelocity();
    },
  });
  gsap.ticker.add(() => {
    velocity *= MARQUEE.velocityDecay;
    if (Math.abs(velocity) < 0.5) velocity = 0;
  });
}

export function getScrollVelocity(): number {
  ensureTracker();
  return velocity;
}
