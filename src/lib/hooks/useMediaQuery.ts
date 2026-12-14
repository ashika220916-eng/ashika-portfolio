"use client";

import { useSyncExternalStore } from "react";
import { MEDIA } from "@/motion.config";

/** Subscribes to a CSS media query. Returns `serverFallback` during SSR. */
export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}

export const useReducedMotion = (): boolean => useMediaQuery(MEDIA.reduceMotion);
export const useIsDesktop = (): boolean => useMediaQuery(MEDIA.desktop);
export const useIsTouch = (): boolean => useMediaQuery(MEDIA.touch);
