"use client";

import { useRef } from "react";
import { PRELOADER_SESSION_KEY } from "@/lib/constants";
import { gsap, useGSAP } from "@/lib/gsap";
import { introStore } from "@/lib/intro-store";
import { site } from "@/lib/site";
import { DURATION, EASE } from "@/motion.config";

/** Scattered letters that assemble into the initials. */
const SCATTER = 38; // vw/vh spread for the starting positions

/**
 * First visit per session: counter 000 → 100 while "AB" assembles from scattered letters,
 * then the ink panel wipes up (clip-path). ≤ 1.8s, click / key to skip.
 * Hidden by CSS when reduced motion is on or it already ran this session.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      html.classList.add("motion-ready");
      const el = root.current;
      const skipPreloader = !html.classList.contains("motion-ok") || html.classList.contains("preloaded");
      if (!el || skipPreloader) {
        introStore.finish();
        return;
      }
      try {
        sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        /* ignore */
      }

      const letters = el.querySelectorAll<HTMLElement>("[data-letter]");
      const ghosts = el.querySelectorAll<HTMLElement>("[data-ghost]");
      const counter = { v: 0 };
      const total = DURATION.preloaderMax;
      const wipe = DURATION.base * 0.8;

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(el, { display: "none" });
          html.classList.add("preloaded");
        },
      });
      tl.to(counter, {
        v: 100,
        duration: total - wipe,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .from(
          letters,
          {
            x: () => `${gsap.utils.random(-SCATTER, SCATTER)}vw`,
            y: () => `${gsap.utils.random(-SCATTER, SCATTER)}vh`,
            rotation: () => gsap.utils.random(-90, 90),
            autoAlpha: 0,
            duration: total - wipe - 0.1,
            ease: EASE.inOut,
            stagger: 0.05,
          },
          0,
        )
        .fromTo(
          ghosts,
          { autoAlpha: 0, scale: 0.6 },
          { autoAlpha: 0.25, scale: 1, duration: 0.3, stagger: { each: 0.04, from: "random" }, yoyo: true, repeat: 1 },
          0,
        )
        .addLabel("wipe")
        .call(() => introStore.finish(), [], "wipe")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: wipe, ease: EASE.inOut }, "wipe");

      const skip = (): void => {
        if (tl.time() < tl.labels.wipe!) tl.seek("wipe");
      };
      el.addEventListener("click", skip);
      window.addEventListener("keydown", skip, { once: true });
      return () => {
        el.removeEventListener("click", skip);
        window.removeEventListener("keydown", skip);
      };
    },
    { scope: root },
  );

  const ghostLetters = "ASHIKABANU".split("");

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader inverse fixed inset-0 z-[99] flex cursor-pointer flex-col justify-between p-[var(--page-x)] [clip-path:inset(0%_0%_0%_0%)]"
    >
      <div className="label-mono flex justify-between !text-on-inverse-muted">
        <span>{site.name} — Portfolio</span>
        <span>Click to skip</span>
      </div>

      <div className="relative flex items-center justify-center">
        {ghostLetters.map((l, i) => (
          <span
            key={i}
            data-ghost
            className="absolute text-[8vw] font-semibold opacity-0"
            style={{ left: `${(i * 37) % 90}%`, top: `${((i * 53) % 80) - 40}%` }}
          >
            {l}
          </span>
        ))}
        <span className="text-[clamp(6rem,22vw,18rem)] leading-none font-semibold tracking-[-0.06em]">
          {site.initials.split("").map((l) => (
            <span key={l} data-letter className="inline-block">
              {l}
            </span>
          ))}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <span className="label-mono !text-on-inverse-muted">Loading ./{site.location.city}</span>
        <span ref={count} className="font-mono text-[clamp(2.5rem,6vw,5rem)] leading-none tabular-nums">
          000
        </span>
      </div>
    </div>
  );
}
