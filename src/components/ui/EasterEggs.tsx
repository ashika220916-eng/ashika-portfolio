"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { DURATION, MEDIA, STAGGER } from "@/motion.config";
import { useToast } from "@/providers/ToastProvider";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

type Sticker = { text: string; shape: "pill" | "circle" | "rect" | "star"; inverse?: boolean; rotate: number; mono?: boolean };

const STICKERS: Sticker[] = [
  { text: site.initials, shape: "circle", inverse: true, rotate: -8 },
  { text: site.principle.tagline, shape: "pill", rotate: 4 },
  { text: "--ink #2b2b2a", shape: "rect", inverse: true, rotate: -3, mono: true },
  { text: "--paper #f3f2ee", shape: "rect", rotate: 6, mono: true },
  { text: `./since ${site.since}`, shape: "pill", inverse: true, rotate: -5, mono: true },
  { text: "✳", shape: "star", rotate: 12 },
  { text: "Atoms → Pages", shape: "pill", rotate: -10 },
  { text: site.location.coordinates, shape: "rect", rotate: 3, mono: true },
  { text: "80% adoption", shape: "circle", rotate: 9 },
  { text: "Hold to say hi", shape: "pill", inverse: true, rotate: -4 },
  { text: "(IST)", shape: "circle", inverse: true, rotate: 14, mono: true },
  { text: "4 states, always", shape: "rect", rotate: -7 },
];

const SHAPE_CLASS: Record<Sticker["shape"], string> = {
  pill: "rounded-full px-6 py-3",
  circle: "rounded-full size-28 flex items-center justify-center text-center p-3",
  rect: "rounded-[10px] px-5 py-4",
  star: "size-24 flex items-center justify-center text-6xl",
};

/**
 * Press `G` → 12-column grid overlay. Konami code → hidden design-system sticker sheet.
 */
export function EasterEggs() {
  const [grid, setGrid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const sequence = useRef<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "g" || e.key === "G") {
        setGrid((g) => !g);
      }
      sequence.current = [...sequence.current, e.key].slice(-KONAMI.length);
      if (sequence.current.join(",").toLowerCase() === KONAMI.join(",").toLowerCase()) {
        sequence.current = [];
        const el = dialog.current;
        if (!el || el.open) return;
        el.showModal();
        toast("Sticker sheet unlocked ✳");
        if (!window.matchMedia(MEDIA.reduceMotion).matches) {
          gsap.from(el.querySelectorAll("[data-sticker]"), {
            scale: 0,
            rotation: () => gsap.utils.random(-40, 40),
            autoAlpha: 0,
            duration: DURATION.base,
            ease: "back.out(1.8)",
            stagger: STAGGER.items,
          });
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toast]);

  return (
    <>
      {grid ? (
        <div aria-hidden="true" className="page-x pointer-events-none fixed inset-0 z-[70]">
          <div className="grid-12 h-full">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="h-full bg-[var(--ink-10)] outline outline-1 outline-[var(--ink-10)]" />
            ))}
          </div>
          <span className="label-mono fixed right-4 bottom-4 rounded-full bg-bg px-3 py-1">Grid · 12 col · press G</span>
        </div>
      ) : null}

      <dialog
        ref={dialog}
        aria-labelledby="sticker-title"
        className="m-auto max-h-[90svh] w-[min(960px,92vw)] overflow-auto rounded-card bg-bg p-[var(--space-7)] text-fg backdrop:bg-[#2b2b2acc] backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="mb-[var(--space-6)] flex items-start justify-between gap-4">
          <div>
            <p className="label-mono">./secret — you found it</p>
            <h2 id="sticker-title" className="text-h2 font-semibold tracking-tight">
              Design-system sticker sheet
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex size-10 items-center justify-center rounded-full border border-rule"
            aria-label="Close sticker sheet"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-6 py-[var(--space-6)]">
          {STICKERS.map((s) => (
            <li
              key={s.text}
              data-sticker
              style={{ rotate: `${s.rotate}deg` }}
              className={`${SHAPE_CLASS[s.shape]} ${s.inverse ? "inverse" : "border border-fg bg-bg"} ${s.mono ? "font-mono text-sm uppercase tracking-wider" : "font-semibold"} shadow-[0_8px_24px_-12px_rgba(43,43,42,0.5)] transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:scale-110`}
            >
              {s.text}
            </li>
          ))}
        </ul>
        <p className="label-mono text-center">↑ ↑ ↓ ↓ ← → ← → B A · press Esc to close</p>
      </dialog>
    </>
  );
}
