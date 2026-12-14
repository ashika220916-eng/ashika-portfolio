"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA } from "@/motion.config";

type CountUpProps = { value: number; suffix?: string; className?: string };

/** Renders the final value on the server; counts up from 0 when scrolled into view. */
export function CountUp({ value, suffix = "", className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        const el = ref.current;
        if (!el) return;
        const counter = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(counter, {
          v: value,
          duration: DURATION.slow * 1.5,
          ease: EASE.out,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.v)}${suffix}`;
          },
        });
        return () => {
          el.textContent = `${value}${suffix}`;
        };
      });
    },
    { scope: ref },
  );

  return (
    <span className={className}>
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {`${value}${suffix}`}
      </span>
    </span>
  );
}
