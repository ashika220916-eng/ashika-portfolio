"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { gsap, useGSAP } from "@/lib/gsap";
import { speaking } from "@/lib/site";
import { MEDIA, QUICK_TO, TILT } from "@/motion.config";

/** Speaking card — tilts in 3D toward the cursor (desktop + motion). */
export function Workshop({ index = "07" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const talk = speaking[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const el = card.current;
        if (!el) return;
        gsap.set(el, { transformPerspective: TILT.perspective });
        const rx = gsap.quickTo(el, "rotationX", QUICK_TO.magnetic);
        const ry = gsap.quickTo(el, "rotationY", QUICK_TO.magnetic);
        const onMove = (e: PointerEvent): void => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          rx(-py * TILT.max * 2);
          ry(px * TILT.max * 2);
        };
        const onLeave = (): void => {
          rx(0);
          ry(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root },
  );

  if (!talk) return null;

  return (
    <section
      ref={root}
      data-section={`(${index}) Speaking`}
      aria-labelledby="speaking-title"
      className="page-x grid-12 relative z-10 bg-bg py-[var(--space-9)]"
    >
      <SectionLabel index={index} className="col-span-12 mb-[var(--space-6)] md:col-span-2">
        Speaking
      </SectionLabel>
      <div className="col-span-12 md:col-span-10">
        <div
          ref={card}
          className="inverse relative grid gap-[var(--space-7)] overflow-hidden rounded-card p-[clamp(24px,4vw,56px)] will-change-transform md:grid-cols-[1fr_auto]"
        >
          <div className="flex flex-col gap-[var(--space-5)]">
            <p className="label-mono !text-on-inverse-muted">./workshop — {talk.date}</p>
            <h2 id="speaking-title" className="text-h1 leading-[0.95] font-semibold tracking-[-0.04em]">
              {talk.title}
            </h2>
            <p className="max-w-[48ch] text-on-inverse-muted">
              {talk.detail}, {talk.venue}.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 md:items-end">
            <span aria-hidden="true" className="text-[clamp(4rem,10vw,9rem)] leading-none">
              ✳
            </span>
            <span className="label-mono !text-on-inverse-muted">Organised &amp; led</span>
          </div>
        </div>
      </div>
    </section>
  );
}
