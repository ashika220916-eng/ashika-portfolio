"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { gsap, useGSAP } from "@/lib/gsap";
import { experience } from "@/lib/site";
import { DURATION, EASE, MEDIA, STAGGER } from "@/motion.config";

/** Vertical line draws itself on scroll; each role's date sticks while its bullets stagger in. */
export function Experience({ index = "05" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motionOK, () => {
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-role]").forEach((role) => {
          gsap.from(role.querySelectorAll("[data-stagger]"), {
            autoAlpha: 0,
            y: 16,
            duration: DURATION.base,
            ease: EASE.out,
            stagger: STAGGER.items,
            scrollTrigger: { trigger: role, start: "top 75%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="experience"
      data-section={`(${index}) Experience`}
      aria-labelledby="experience-title"
      className="page-x relative z-10 bg-bg py-[var(--space-10)]"
    >
      <div className="grid-12 mb-[var(--space-8)] items-end">
        <SectionLabel index={index} className="col-span-12 md:col-span-2">
          So far
        </SectionLabel>
        <h2 id="experience-title" className="col-span-12 text-h1 leading-none font-semibold tracking-[-0.04em] md:col-span-10">
          Experience
        </h2>
      </div>

      <div data-timeline className="relative">
        <div className="absolute top-0 bottom-0 left-0 w-px bg-rule md:left-[calc(25%-var(--gutter)/2)]" aria-hidden="true">
          <div ref={line} className="h-full w-px origin-top bg-fg" />
        </div>

        <ol className="flex flex-col gap-[var(--space-9)]">
          {experience.map((job) => (
            <li key={job.company} data-role className="grid-12 relative pl-[var(--space-5)] md:pl-0">
              <div className="col-span-12 mb-[var(--space-4)] md:col-span-2 md:mb-0">
                <p className="label-mono md:sticky md:top-[calc(var(--nav-h)+var(--space-5))]">
                  {job.start} — {job.end}
                </p>
              </div>
              <div className="col-span-12 md:col-span-9 md:col-start-4">
                <h3 data-stagger className="text-h2 leading-tight font-semibold tracking-[-0.03em]">
                  {job.role}
                </h3>
                <p data-stagger className="label-mono mt-2">
                  {job.company}
                </p>
                <ul className="mt-[var(--space-5)] flex flex-col gap-3">
                  {job.points.map((p) => (
                    <li key={p} data-stagger className="flex gap-3 text-muted">
                      <span aria-hidden="true" className="text-fg">
                        →
                      </span>
                      <span className="max-w-[62ch]">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
