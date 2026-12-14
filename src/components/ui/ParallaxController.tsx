"use client";

import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion.config";

/** Max travel (yPercent of the element) at speed = 1. */
const PARALLAX_RANGE = 6;

/**
 * Single utility that reads every `[data-speed]` on the page and scrubs it vertically.
 * Re-scans on route change. Desktop + motion only.
 */
export function ParallaxController() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = Number(el.dataset.speed) || 0;
          if (!speed) return;
          gsap.fromTo(
            el,
            { yPercent: -PARALLAX_RANGE * speed },
            {
              yPercent: PARALLAX_RANGE * speed,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
