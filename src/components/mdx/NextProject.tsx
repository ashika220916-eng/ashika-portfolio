"use client";

import Image from "next/image";
import { useRef } from "react";
import { CASE_HERO_RATIO } from "@/lib/constants";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA } from "@/motion.config";
import { TransitionLink } from "@/providers/TransitionProvider";

type NextProjectProps = { slug: string; title: string; sector: string; image: string; imageAlt: string };

/** Large "Next case study" card. Hovering opens the image mask; clicking flies the image into the next hero. */
export function NextProject({ slug, title, sector, image }: NextProjectProps) {
  const root = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const link = root.current?.querySelector("a");
        const m = media.current;
        if (!link || !m) return;
        gsap.set(m, { clipPath: "inset(12% 18% 12% 18% round 14px)" });
        const open = (): void => {
          gsap.to(m, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: DURATION.base, ease: EASE.out });
        };
        const close = (): void => {
          gsap.to(m, { clipPath: "inset(12% 18% 12% 18% round 14px)", duration: DURATION.base, ease: EASE.inOut });
        };
        link.addEventListener("pointerenter", open);
        link.addEventListener("pointerleave", close);
        return () => {
          link.removeEventListener("pointerenter", open);
          link.removeEventListener("pointerleave", close);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="page-x relative z-10 bg-bg py-[var(--space-10)]">
      <TransitionLink
        href={`/work/${slug}`}
        transitionTitle={title}
        data-cursor="view"
        getShared={() => (media.current ? { el: media.current, key: slug } : null)}
        className="group grid-12 items-end gap-y-[var(--space-6)] border-t border-rule pt-[var(--space-6)]"
      >
        <div className="col-span-12 lg:col-span-5">
          <p className="label-mono">Next case study (→)</p>
          <p className="mt-[var(--space-4)] text-h1 leading-[0.95] font-semibold tracking-[-0.045em]">
            <span className="draw-line">{title}</span>
          </p>
          <p className="label-mono mt-[var(--space-4)]">{sector}</p>
        </div>
        <div
          ref={media}
          className="relative col-span-12 overflow-hidden rounded-card lg:col-span-7"
          style={{ aspectRatio: `${CASE_HERO_RATIO}` }}
        >
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top" />
        </div>
      </TransitionLink>
    </div>
  );
}
