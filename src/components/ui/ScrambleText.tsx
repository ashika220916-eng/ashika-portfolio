"use client";

import { useEffect, useRef } from "react";
import { GLYPHS, MEDIA, SCRAMBLE } from "@/motion.config";

const randomGlyph = (): string => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "#";

/**
 * Mono text that scrambles through random glyphs and settles left → right when its
 * closest interactive ancestor (a/button) is hovered or focused. Real text stays for screen readers.
 */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>("a, button") ?? el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia(MEDIA.reduceMotion).matches) return;

    let frame = 0;
    let start = 0;
    const run = (now: number): void => {
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / SCRAMBLE.durationMs);
      const settled = Math.floor(progress * text.length);
      el.textContent = Array.from(text)
        .map((c, i) => (i < settled || c === " " ? c : randomGlyph()))
        .join("");
      if (progress < 1) frame = requestAnimationFrame(run);
    };
    const play = (): void => {
      cancelAnimationFrame(frame);
      start = 0;
      frame = requestAnimationFrame(run);
    };
    host.addEventListener("pointerenter", play);
    host.addEventListener("focus", play);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", play);
      host.removeEventListener("focus", play);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
