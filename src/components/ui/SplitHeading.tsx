"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { introStore } from "@/lib/intro-store";
import { DURATION, EASE, MEDIA, REVEAL, STAGGER } from "@/motion.config";

type SplitHeadingProps = {
  as?: "h1" | "h2" | "p";
  children: ReactNode;
  className?: string;
  id?: string;
  /** "mount" waits for the preloader then plays; "scroll" plays when scrolled into view. */
  trigger?: "mount" | "scroll";
};

/** Masked line + char reveal. Keeps the original text for screen readers (SplitText aria: "auto"). */
export function SplitHeading({ as: Tag = "h1", children, className, id, trigger = "mount" }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motionOK, reduce: MEDIA.reduceMotion }, (ctx) => {
        if (ctx.conditions?.reduce) {
          gsap.from(el, { autoAlpha: 0, duration: DURATION.instant });
          return;
        }
        const split = SplitText.create(el, { type: "lines,chars", mask: "lines", linesClass: "split-line", aria: "auto" });
        const tween = gsap.from(split.chars, {
          yPercent: REVEAL.textYPercent,
          rotate: REVEAL.textRotate,
          duration: DURATION.slow,
          ease: EASE.out,
          stagger: STAGGER.chars,
          paused: trigger === "mount",
          scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 85%", once: true } : undefined,
        });
        let unsubscribe: (() => void) | undefined;
        if (trigger === "mount") {
          const play = (): void => {
            tween.play();
          };
          if (introStore.get()) play();
          else unsubscribe = introStore.subscribe(play);
        }
        return () => {
          unsubscribe?.();
          split.revert();
        };
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-hero-hide={trigger === "mount" ? "" : undefined}>
      {children}
    </Tag>
  );
}
