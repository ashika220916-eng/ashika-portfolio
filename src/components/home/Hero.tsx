"use client";

import { useRef } from "react";
import { HeroBackground } from "@/components/home/HeroBackground";
import { LiveClock } from "@/components/ui/LiveClock";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { introStore } from "@/lib/intro-store";
import { site } from "@/lib/site";
import { DURATION, EASE, MEDIA, REVEAL, STAGGER } from "@/motion.config";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const h1 = title.current;
      if (!el || !h1) return;
      const metas = el.querySelectorAll("[data-meta]");
      const mm = gsap.matchMedia();

      mm.add({ motion: MEDIA.motionOK, reduce: MEDIA.reduceMotion, desktop: MEDIA.desktopMotion }, (ctx) => {
        const { reduce, desktop } = ctx.conditions ?? {};

        if (reduce) {
          gsap.from([h1, ...metas], { autoAlpha: 0, duration: DURATION.instant });
          return;
        }

        const split = SplitText.create(h1, { type: "lines,chars", mask: "lines", linesClass: "split-line", aria: "auto" });
        const intro = gsap
          .timeline({ paused: true })
          .from(split.chars, {
            yPercent: REVEAL.textYPercent,
            rotate: REVEAL.textRotate,
            duration: DURATION.slow,
            ease: EASE.out,
            stagger: STAGGER.chars,
          })
          .from(metas, { autoAlpha: 0, y: 12, duration: DURATION.base, ease: EASE.out, stagger: STAGGER.items }, "-=0.9");

        const play = (): void => {
          intro.play();
        };
        let unsubscribe: (() => void) | undefined;
        if (introStore.get()) play();
        else unsubscribe = introStore.subscribe(play);

        // Scroll: title scales down & fades while the next section slides over (pinned, scrubbed).
        if (desktop) {
          gsap.to("[data-hero-content]", {
            scale: 0.86,
            yPercent: -6,
            autoAlpha: 0.15,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true, pin: true, pinSpacing: false },
          });
        }

        return () => {
          unsubscribe?.();
          split.revert();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-section="(00) Index"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <HeroBackground />

      <div
        data-hero-content
        className="page-x relative flex min-h-svh flex-col justify-end pt-[calc(var(--nav-h)+var(--space-6))] pb-[var(--space-7)] will-change-transform"
      >
        <div className="grid-12 label-mono mb-auto gap-y-3" data-hero-hide>
          <span data-meta className="col-span-6 md:col-span-3">
            (UI/UX) {site.title}
          </span>
          <span data-meta className="col-span-6 md:col-span-3">
            {site.sectors.join(" · ")}
          </span>
          <span data-meta className="col-span-6 md:col-span-3">
            Based in {site.location.city}
          </span>
          <LiveClock className="col-span-6 md:col-span-3 md:text-right" />
        </div>

        <h1
          ref={title}
          id="hero-title"
          data-hero-hide
          className="mt-[var(--space-9)] text-display leading-[0.84] font-semibold tracking-[-0.055em]"
        >
          <span className="block">Product</span>
          <span className="block md:pl-[16vw]">Designer</span>
        </h1>

        <div
          className="grid-12 label-mono mt-[var(--space-6)] gap-y-3 border-t border-rule pt-[var(--space-4)]"
          data-hero-hide
        >
          <span data-meta className="col-span-6 md:col-span-2">
            ./since {site.since}
          </span>
          <span data-meta className="col-span-6 md:col-span-3">
            {site.location.coordinates}
          </span>
          <span data-meta className="col-span-12 md:col-span-5">
            {site.status}
          </span>
          <a
            data-meta
            href="#intro"
            className="col-span-12 flex items-center gap-2 text-fg md:col-span-2 md:justify-end"
          >
            Scroll <span className="scroll-cue" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
