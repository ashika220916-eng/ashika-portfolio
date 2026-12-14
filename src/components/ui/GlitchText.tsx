"use client";

import { useEffect, useRef } from "react";
import { GLYPHS, MEDIA, SCRAMBLE } from "@/motion.config";

/**
 * Decorative glitch: every few seconds a handful of characters flicker to random glyphs.
 * The visible copy is aria-hidden; the real text is kept for screen readers.
 */
export function GlitchText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(MEDIA.reduceMotion).matches) return;
    const chars = Array.from(text);
    let frameTimer = 0;

    const glitch = (): void => {
      let frames = 0;
      const step = (): void => {
        frames += 1;
        if (frames > SCRAMBLE.glitchFrames) {
          el.textContent = text;
          return;
        }
        el.textContent = chars
          .map((c) => (c !== " " && Math.random() < 0.18 ? (GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? c) : c))
          .join("");
        frameTimer = window.setTimeout(step, SCRAMBLE.frameMs);
      };
      step();
    };

    const interval = window.setInterval(glitch, SCRAMBLE.glitchEveryMs);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(frameTimer);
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
