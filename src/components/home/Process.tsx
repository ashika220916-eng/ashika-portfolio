"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { gsap, useGSAP } from "@/lib/gsap";
import { processPhases } from "@/lib/site";
import { DURATION, EASE, MEDIA, STAGGER } from "@/motion.config";

/**
 * Double Diamond. Desktop + motion: pinned, scrolls horizontally through 5 panels with a progress bar.
 * Mobile / reduced motion: panels stack vertically.
 */
export function Process({ index = "04" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const el = root.current;
        const t = track.current;
        if (!el || !t) return;
        const distance = (): number => t.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
          },
        });
        tl.to(t, { x: () => -distance(), ease: "none" }, 0).fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      });
      mm.add(MEDIA.motionOK, () => {
        gsap.from(root.current?.querySelectorAll("[data-phase-methods] li") ?? [], {
          autoAlpha: 0,
          y: 10,
          duration: DURATION.fast,
          ease: EASE.out,
          stagger: STAGGER.items / 2,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process"
      data-section={`(${index}) Process`}
      aria-labelledby="process-title"
      className="relative z-10 overflow-hidden bg-bg lg:h-svh"
    >
      <div className="page-x flex items-end justify-between pt-[var(--space-9)] lg:pt-[calc(var(--nav-h)+var(--space-6))]">
        <div>
          <SectionLabel index={index}>Process</SectionLabel>
          <h2 id="process-title" className="mt-3 text-h1 leading-none font-semibold tracking-[-0.04em]">
            Double Diamond
          </h2>
        </div>
        <p className="label-mono hidden lg:block">Scroll → 5 phases</p>
      </div>

      <div
        ref={track}
        className="page-x flex flex-col gap-[var(--space-5)] py-[var(--space-7)] lg:w-max lg:flex-row lg:gap-[var(--gutter)] lg:py-[var(--space-7)]"
      >
        {processPhases.map((phase, i) => (
          <article
            key={phase.name}
            className={`flex min-h-[48svh] flex-col justify-between rounded-card border border-rule p-[var(--space-6)] lg:h-[58svh] lg:w-[min(38vw,560px)] ${i % 2 === 1 ? "inverse border-transparent" : "bg-bg"}`}
          >
            <div className="flex items-start justify-between">
              <span className={`label-mono ${i % 2 === 1 ? "!text-on-inverse-muted" : ""}`}>
                [{String(i + 1).padStart(2, "0")}] / 05
              </span>
              <span aria-hidden="true" className="text-3xl">
                {i < 2 ? "◇" : i < 4 ? "◆" : "✳"}
              </span>
            </div>
            <div>
              <h3 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]">{phase.name}</h3>
              <p className={`mt-[var(--space-4)] max-w-[36ch] ${i % 2 === 1 ? "text-on-inverse-muted" : "text-muted"}`}>
                {phase.line}
              </p>
              <ul data-phase-methods className="mt-[var(--space-5)] flex flex-wrap gap-2">
                {phase.methods.map((m) => (
                  <li
                    key={m}
                    className={`label-mono rounded-full border px-3 py-1 ${i % 2 === 1 ? "border-inverse-rule !text-on-inverse" : "border-rule !text-fg"}`}
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="page-x absolute inset-x-0 bottom-[var(--space-5)] hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-rule">
          <div ref={bar} className="h-px w-full origin-left scale-x-0 bg-fg" />
        </div>
      </div>
    </section>
  );
}
