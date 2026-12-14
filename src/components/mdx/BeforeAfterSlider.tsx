"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA } from "@/motion.config";

type Img = { src: string; alt: string };

export type BeforeAfterSliderProps = {
  before: Img;
  after: Img;
  beforeLabel?: string;
  afterLabel?: string;
  /** Frame aspect ratio (w/h). Images are contained, so mismatched ratios still line up. */
  aspect?: number;
};

const STEP = { small: 2, large: 10 } as const;
const START = 50;

/**
 * Drag-to-compare. The "before" image sits on top, clipped from the right; the handle shows the split.
 * Keyboard: ←/→ (Shift = bigger steps), Home/End. On first scroll-in it sweeps 100% → 50% once.
 */
export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  aspect = 16 / 10,
}: BeforeAfterSliderProps) {
  const root = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const pos = useRef(START);
  const dragging = useRef(false);

  const render = (value: number): void => {
    const v = gsap.utils.clamp(0, 100, value);
    pos.current = v;
    gsap.set(top.current, { clipPath: `inset(0% ${100 - v}% 0% 0%)` });
    gsap.set(handle.current, { xPercent: v });
    const k = knob.current;
    if (k) {
      k.setAttribute("aria-valuenow", String(Math.round(v)));
      k.setAttribute("aria-valuetext", `${Math.round(v)}% ${beforeLabel.toLowerCase()} visible`);
    }
  };

  useGSAP(
    () => {
      render(START);
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        const proxy = { v: 100 };
        render(100);
        gsap.to(proxy, {
          v: START,
          duration: DURATION.slow * 1.5,
          ease: EASE.inOut,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
          onUpdate: () => {
            if (!dragging.current) render(proxy.v);
          },
        });
      });
    },
    { scope: root },
  );

  const fromPointer = (e: PointerEvent<HTMLDivElement>): void => {
    const rect = root.current?.getBoundingClientRect();
    if (!rect) return;
    render(((e.clientX - rect.left) / rect.width) * 100);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const step = e.shiftKey ? STEP.large : STEP.small;
    const map: Record<string, number> = {
      ArrowLeft: pos.current - step,
      ArrowDown: pos.current - step,
      ArrowRight: pos.current + step,
      ArrowUp: pos.current + step,
      Home: 0,
      End: 100,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    dragging.current = true;
    render(next);
  };

  return (
    <div
      ref={root}
      data-cursor="drag"
      className="relative touch-pan-y overflow-hidden rounded-card border border-rule bg-[#fbfaf8] select-none"
      style={{ aspectRatio: `${aspect}` }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
      }}
    >
      <div className="absolute inset-0 p-[clamp(8px,1.5vw,20px)]">
        <div className="relative h-full w-full">
          <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-contain" />
        </div>
      </div>
      <div ref={top} className="absolute inset-0 bg-[#f3f1ec] p-[clamp(8px,1.5vw,20px)]">
        <div className="relative h-full w-full">
          <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-contain" />
        </div>
      </div>

      <span className="label-mono inverse absolute top-3 left-3 rounded-full px-3 py-1 !text-on-inverse">{beforeLabel}</span>
      <span className="label-mono absolute top-3 right-3 rounded-full border border-rule bg-bg px-3 py-1 !text-fg">{afterLabel}</span>

      {/* Handle: a full-width layer translated by xPercent so only transforms animate. */}
      <div ref={handle} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-[#1F1E1E]" />
        <div
          ref={knob}
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={START}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-0 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1F1E1E] font-mono text-xs text-[#FEFEFE] shadow-lg"
        >
          ⟷
        </div>
      </div>
    </div>
  );
}
