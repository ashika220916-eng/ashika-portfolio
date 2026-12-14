"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsTouch, useReducedMotion } from "@/lib/hooks/useMediaQuery";
import { EASE, SMOOTH_SCROLL } from "@/motion.config";

type ScrollTarget = number | string | HTMLElement;

type SmoothScrollContextValue = {
  /** Current Lenis instance; null when smooth scroll is off (reduced motion / touch). */
  getLenis: () => Lenis | null;
  scrollTo: (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => void;
  /** Pause scrolling (menu, preloader). */
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

/** Resolve a named GSAP ease into a function Lenis can use. */
const lenisEasing = (t: number): number => gsap.parseEase(EASE.inOut)(t);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // One Lenis instance, driven by the GSAP ticker so ScrollTrigger and Lenis share a frame.
  useEffect(() => {
    if (reducedMotion || isTouch) return;

    const instance = new Lenis({
      lerp: SMOOTH_SCROLL.lerp,
      wheelMultiplier: SMOOTH_SCROLL.wheelMultiplier,
      autoRaf: false,
      anchors: true,
    });

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number): void => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, isTouch]);

  // Re-measure triggers once fonts and images have settled.
  useEffect(() => {
    const refresh = (): void => ScrollTrigger.refresh();
    void document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  // New route → start at the top.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  const scrollTo = useCallback<SmoothScrollContextValue["scrollTo"]>(
    (target, options = {}) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: options.offset ?? 0,
          immediate: options.immediate ?? false,
          duration: SMOOTH_SCROLL.scrollToDuration,
          easing: lenisEasing,
        });
        return;
      }
      // Native fallback (reduced motion / touch).
      const behavior: ScrollBehavior = reducedMotion || options.immediate ? "auto" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
        return;
      }
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      el?.scrollIntoView({ behavior });
    },
    [reducedMotion],
  );

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      getLenis: () => lenisRef.current,
      scrollTo,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [scrollTo],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>");
  return ctx;
}
