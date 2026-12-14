"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { MEDIA, QUICK_TO } from "@/motion.config";

/** Phase 6: R3F noise-gradient shader, lazy-loaded on desktop only. */
const HeroCanvas = dynamic(() => import("@/components/home/HeroCanvas").then((m) => m.HeroCanvas), {
  ssr: false,
});

/** Resting position of the blob before the cursor moves (fraction of hero size). */
const BLOB_START = { x: 0.7, y: 0.35 } as const;

/**
 * Static CSS gradient (always) + a soft blob that follows the cursor with lag (desktop),
 * upgraded to the WebGL shader once the browser is idle and the hero is in view.
 */
export function HeroBackground() {
  const root = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const canWebGL = useMediaQuery(MEDIA.desktopMotion);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!canWebGL) return;
    const el = root.current;
    if (!el) return;
    let idleId = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
      idleId = ric(() => setIdle(true));
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelIdleCallback?.(idleId);
    };
  }, [canWebGL]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const el = root.current;
        const b = blob.current;
        if (!el || !b) return;
        const start = el.getBoundingClientRect();
        gsap.set(b, { x: start.width * BLOB_START.x, y: start.height * BLOB_START.y });
        const xTo = gsap.quickTo(b, "x", QUICK_TO.follower);
        const yTo = gsap.quickTo(b, "y", QUICK_TO.follower);
        const onMove = (e: PointerEvent): void => {
          const rect = el.getBoundingClientRect();
          xTo(e.clientX - rect.left);
          yTo(e.clientY - rect.top);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,var(--ink-10),transparent_60%),radial-gradient(80%_60%_at_0%_100%,var(--ink-10),transparent_65%)] dark:bg-[radial-gradient(120%_80%_at_80%_0%,#f3f2ee14,transparent_60%),radial-gradient(80%_60%_at_0%_100%,#f3f2ee10,transparent_65%)]" />
      {canWebGL && idle ? <HeroCanvas /> : null}
      <div
        ref={blob}
        className="absolute top-0 left-0 hidden size-[42vw] max-w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--fg)_0%,transparent_65%)] opacity-[0.07] blur-2xl lg:block"
      />
    </div>
  );
}
