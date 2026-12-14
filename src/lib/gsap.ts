"use client";

/**
 * Single GSAP entry point. Import gsap and plugins from here, never from "gsap" directly,
 * so plugins and custom eases are guaranteed to be registered exactly once.
 */
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { CUSTOM_EASES, EASE } from "@/motion.config";

let registered = false;

function register(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip, Observer, CustomEase);

  for (const [name, path] of Object.entries(CUSTOM_EASES)) {
    CustomEase.create(name, path);
  }

  gsap.defaults({ ease: EASE.out });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

register();

export { gsap, useGSAP, ScrollTrigger, SplitText, Flip, Observer, CustomEase };
