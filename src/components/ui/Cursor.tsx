"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA, QUICK_TO } from "@/motion.config";

type CursorState = "default" | "link" | "view" | "drag" | "hidden";

const LABELS: Partial<Record<CursorState, string>> = { view: "View", drag: "← Drag →" };
const INTERACTIVE = "a, button, [role='button'], [role='slider'], summary, label, input, select, textarea";

/**
 * Dot + lagging ring, mix-blend-mode: difference so it reads on paper and ink.
 * States come from the nearest `data-cursor="view|drag|hidden"` or any interactive element ("link").
 * Desktop + motion only; never replaces the focus ring (keyboard focus is unaffected).
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MEDIA.desktopMotion, () => {
      const r = root.current;
      if (!r || !dot.current || !ring.current) return;
      document.documentElement.classList.add("has-cursor");

      const dotX = gsap.quickTo(dot.current, "x", QUICK_TO.cursorDot);
      const dotY = gsap.quickTo(dot.current, "y", QUICK_TO.cursorDot);
      const ringX = gsap.quickTo(ring.current, "x", QUICK_TO.cursorRing);
      const ringY = gsap.quickTo(ring.current, "y", QUICK_TO.cursorRing);

      const setState = (state: CursorState): void => {
        if (r.dataset.state === state) return;
        r.dataset.state = state;
        if (label.current) label.current.textContent = LABELS[state] ?? "";
      };

      const onMove = (e: PointerEvent): void => {
        if (e.pointerType !== "mouse") return;
        r.dataset.visible = "true";
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
      };
      const onOver = (e: PointerEvent): void => {
        const target = e.target instanceof Element ? e.target : null;
        const explicit = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor as CursorState | undefined;
        if (explicit) return setState(explicit);
        setState(target?.closest(INTERACTIVE) ? "link" : "default");
      };
      const onLeave = (): void => {
        r.dataset.visible = "false";
      };
      const onDown = (): void => r.classList.add("is-down");
      const onUp = (): void => r.classList.remove("is-down");

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);

      return () => {
        document.documentElement.classList.remove("has-cursor");
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
      };
    });
  });

  return (
    <div ref={root} aria-hidden="true" className="cursor" data-state="default" data-visible="false">
      <div ref={ring} className="cursor-ring-pos">
        <div className="cursor-ring">
          <span ref={label} className="cursor-label" />
        </div>
      </div>
      <div ref={dot} className="cursor-dot-pos">
        <div className="cursor-dot" />
      </div>
    </div>
  );
}
