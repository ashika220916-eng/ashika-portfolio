"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { Marquee } from "@/components/ui/Marquee";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { DURATION, EASE, MEDIA, REVEAL, STAGGER } from "@/motion.config";

export function Principle() {
  const root = useRef<HTMLElement>(null);
  const quote = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        if (!quote.current) return;
        const split = SplitText.create(quote.current, { type: "lines", mask: "lines", linesClass: "split-line", aria: "auto" });
        gsap.from(split.lines, {
          yPercent: REVEAL.textYPercent,
          duration: DURATION.slow,
          ease: EASE.out,
          stagger: STAGGER.rows,
          scrollTrigger: { trigger: quote.current, start: "top 80%", once: true },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section="(02) Principle"
      aria-label="Principle"
      className="inverse relative z-10 overflow-hidden py-[var(--space-10)]"
    >
      {/* Velocity marquee behind the statement */}
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-[0.07]">
        <Marquee velocity speed={1}>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="pr-[0.4em] text-[22vw] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap">
              {site.principle.tagline} ✳
            </span>
          ))}
        </Marquee>
      </div>

      <div className="page-x grid-12 relative">
        <SectionLabel index="02" className="col-span-12 mb-[var(--space-6)] !text-on-inverse-muted md:col-span-2">
          Principle
        </SectionLabel>
        <div className="col-span-12 md:col-span-10">
          <p ref={quote} className="text-h1 leading-[1.02] font-medium tracking-[-0.035em]">
            “{site.principle.statement}”
          </p>
          <p className="label-mono mt-[var(--space-6)] !text-on-inverse-muted">— {site.principle.tagline}</p>
        </div>
      </div>
    </section>
  );
}
