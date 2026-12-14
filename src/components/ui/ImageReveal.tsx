"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA, REVEAL } from "@/motion.config";

export type ImageRevealProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Parallax strength read by ParallaxController (0 = none, ~0.5–1 subtle). */
  speed?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Visual frame: "plain" (no bg) or "card" (paper card with padding, for UI shots). */
  frame?: "plain" | "card";
  /** Destination for shared-element page transitions. */
  sharedTarget?: string;
  /** Crop to a fixed aspect ratio (w/h); otherwise uses the image's own ratio. */
  aspect?: number;
  objectPosition?: string;
};

/**
 * clip-path reveal (inset 100% → 0) with the image scaling 1.15 → 1 inside the mask.
 * Optional parallax via `data-speed` on an inner wrapper (ParallaxController).
 * Reduced motion: 200ms fade.
 */
export function ImageReveal({
  src,
  alt,
  width,
  height,
  caption,
  speed,
  priority = false,
  sizes = "(min-width: 1024px) 70vw, 100vw",
  className,
  frame = "plain",
  sharedTarget,
  aspect,
  objectPosition,
}: ImageRevealProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (priority) return; // above-the-fold images are never hidden (LCP)
      const mask = root.current?.querySelector<HTMLElement>("[data-reveal-mask]");
      const img = root.current?.querySelector<HTMLElement>("img");
      if (!mask || !img) return;
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motionOK, reduce: MEDIA.reduceMotion }, (ctx) => {
        const trigger = { trigger: mask, start: "top 88%", once: true };
        if (ctx.conditions?.reduce) {
          gsap.from(mask, { autoAlpha: 0, duration: DURATION.instant, scrollTrigger: trigger });
          return;
        }
        gsap
          .timeline({ scrollTrigger: trigger })
          .fromTo(
            mask,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.slow, ease: EASE.out },
          )
          .fromTo(img, { scale: REVEAL.imageScaleFrom }, { scale: 1, duration: DURATION.slow * 1.4, ease: EASE.out }, 0);
      });
    },
    { scope: root },
  );

  const ratio = aspect ?? width / height;
  const hasParallax = Boolean(speed);

  return (
    <figure ref={root} className={className}>
      <div
        data-reveal-mask
        data-shared-target={sharedTarget}
        className={`relative overflow-hidden rounded-card ${frame === "card" ? "border border-rule bg-[#fbfaf8] p-[clamp(8px,2vw,24px)]" : ""}`}
      >
        <div className="relative overflow-hidden" style={{ aspectRatio: `${ratio}` }}>
          <div
            data-speed={hasParallax ? speed : undefined}
            className={hasParallax ? "absolute inset-x-0 -top-[8%] h-[116%]" : "absolute inset-0"}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className={aspect ? "object-cover" : "object-contain"}
              style={objectPosition ? { objectPosition } : undefined}
            />
          </div>
        </div>
      </div>
      {caption ? <figcaption className="label-mono mt-3">{caption}</figcaption> : null}
    </figure>
  );
}
