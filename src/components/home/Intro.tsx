"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { getScrollVelocity } from "@/lib/velocity";
import { MEDIA, REVEAL } from "@/motion.config";

/** Base spin (deg/frame) and how much scroll velocity adds. */
const STAR = { baseSpin: 0.15, velocitySpin: 0.006 } as const;

export function Intro() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const star = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        if (!text.current) return;
        const split = SplitText.create(text.current, { type: "words", aria: "auto" });
        gsap.fromTo(
          split.words,
          { opacity: REVEAL.wordOpacityFrom },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: text.current, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );

        let rotation = 0;
        const spin = (): void => {
          rotation += STAR.baseSpin + Math.abs(getScrollVelocity()) * STAR.velocitySpin;
          gsap.set(star.current, { rotation });
        };
        gsap.ticker.add(spin);
        return () => {
          gsap.ticker.remove(spin);
          split.revert();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="intro"
      data-section="(01) Intro"
      aria-label="Introduction"
      className="page-x grid-12 relative z-10 bg-bg py-[var(--space-10)]"
    >
      <SectionLabel index="01" className="col-span-12 mb-[var(--space-6)] md:col-span-2">
        Intro
      </SectionLabel>
      <p
        ref={text}
        className="col-span-12 text-h1 leading-[1.04] font-medium tracking-[-0.035em] md:col-span-10"
      >
        I&apos;m {site.firstName}{" "}
        <span ref={star} aria-hidden="true" className="inline-block origin-center">
          ✳
        </span>{" "}
        {site.positioning}
      </p>
      <div className="col-span-12 mt-[var(--space-8)] grid gap-[var(--space-6)] md:col-span-10 md:col-start-3 md:grid-cols-2">
        <p className="label-mono">./log</p>
        <p className="max-w-[52ch] text-muted">{site.bio}</p>
      </div>
    </section>
  );
}
