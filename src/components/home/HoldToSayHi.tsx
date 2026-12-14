"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { DURATION, EASE, MEDIA } from "@/motion.config";
import { useToast } from "@/providers/ToastProvider";

const RING = { size: 132, stroke: 2, particles: 26, spread: 140 } as const;
const RADIUS = (RING.size - RING.stroke) / 2;

/**
 * Press-and-hold: a ring fills over 1.2s; on completion the email is copied, particles burst and a toast confirms.
 * Releasing early reverses the ring. Keyboard: hold Space or Enter.
 * (The ring uses SVG stroke-dashoffset — the one non-transform property animated on the site; it's a 132px SVG.)
 */
export function HoldToSayHi() {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const burst = useRef<HTMLDivElement>(null);
  const tween = useRef<ReturnType<typeof gsap.to> | null>(null);
  const holding = useRef(false);
  const { toast } = useToast();

  // Tweens are created in event handlers, so clean them up on unmount.
  useEffect(
    () => () => {
      tween.current?.kill();
    },
    [],
  );

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(site.email);
      toast("Email copied ✳");
    } catch {
      toast(site.email);
    }
  };

  const explode = (): void => {
    const host = burst.current;
    if (!host || window.matchMedia(MEDIA.reduceMotion).matches) return;
    const dots = Array.from({ length: RING.particles }, () => {
      const d = document.createElement("span");
      d.className = "absolute left-1/2 top-1/2 size-2 -ml-1 -mt-1 rounded-full bg-fg";
      host.appendChild(d);
      return d;
    });
    gsap.to(dots, {
      x: () => gsap.utils.random(-RING.spread, RING.spread),
      y: () => gsap.utils.random(-RING.spread, RING.spread),
      scale: () => gsap.utils.random(0.4, 1.6),
      autoAlpha: 0,
      duration: DURATION.slow,
      ease: EASE.out,
      onComplete: () => dots.forEach((d) => d.remove()),
    });
  };

  const start = (): void => {
    if (holding.current) return;
    holding.current = true;
    tween.current?.kill();
    const reduce = window.matchMedia(MEDIA.reduceMotion).matches;
    tween.current = gsap.to(ring.current, {
      strokeDashoffset: 0,
      duration: reduce ? DURATION.instant : DURATION.holdToSayHi,
      ease: "none",
      onComplete: () => {
        holding.current = false;
        void copy();
        explode();
        gsap.to(ring.current, { strokeDashoffset: 1, duration: DURATION.base, ease: EASE.inOut, delay: DURATION.fast });
      },
    });
  };

  const release = (): void => {
    if (!holding.current) return;
    holding.current = false;
    tween.current?.kill();
    tween.current = gsap.to(ring.current, { strokeDashoffset: 1, duration: DURATION.fast, ease: EASE.out });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>): void => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start();
    }
  };
  const onKeyUp = (e: KeyboardEvent<HTMLButtonElement>): void => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      release();
    }
  };

  return (
    <div ref={root} className="relative inline-flex items-center justify-center" style={{ width: RING.size, height: RING.size }}>
      <div ref={burst} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <svg aria-hidden="true" width={RING.size} height={RING.size} className="absolute inset-0 -rotate-90">
        <circle cx={RING.size / 2} cy={RING.size / 2} r={RADIUS} fill="none" stroke="var(--inverse-rule)" strokeWidth={RING.stroke} />
        <circle
          ref={ring}
          cx={RING.size / 2}
          cy={RING.size / 2}
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth={RING.stroke}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
        />
      </svg>
      <button
        type="button"
        onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onBlur={release}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={`Press and hold to copy ${site.email}`}
        className="label-mono relative flex size-[calc(100%-16px)] touch-none items-center justify-center rounded-full bg-on-inverse text-center leading-tight !text-inverse select-none"
      >
        Hold to
        <br />
        say hi
      </button>
    </div>
  );
}
