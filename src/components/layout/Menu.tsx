"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type RefObject } from "react";
import { LiveClock } from "@/components/ui/LiveClock";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { gsap, useGSAP } from "@/lib/gsap";
import { nav, site } from "@/lib/site";
import { DURATION, EASE, MEDIA, STAGGER } from "@/motion.config";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";
import { TransitionLink } from "@/providers/TransitionProvider";

type MenuProps = { open: boolean; onClose: () => void; originRef: RefObject<HTMLButtonElement | null> };

/** Full-screen menu: circular clip-path reveal from the menu button, links stagger in. Focus is trapped. */
export function Menu({ open, onClose, originRef }: MenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  // Close on route change.
  useEffect(() => {
    if (lastPath.current !== pathname && open) onClose();
    lastPath.current = pathname;
  }, [pathname, open, onClose]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = window.matchMedia(MEDIA.reduceMotion).matches;
      const rect = originRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth;
      const y = rect ? rect.top + rect.height / 2 : 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const links = el.querySelectorAll("[data-menu-item]");

      if (open) {
        stop();
        gsap.set(el, { visibility: "visible" });
        if (reduce) {
          gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: DURATION.instant });
        } else {
          gsap
            .timeline()
            .fromTo(
              el,
              { clipPath: `circle(0px at ${x}px ${y}px)` },
              { clipPath: `circle(${radius}px at ${x}px ${y}px)`, duration: DURATION.base, ease: EASE.inOut },
            )
            .from(links, { yPercent: 110, autoAlpha: 0, duration: DURATION.base, ease: EASE.out, stagger: STAGGER.items }, "-=0.4");
        }
        el.querySelector<HTMLElement>("a, button")?.focus();
      } else if (el.style.visibility === "visible") {
        start();
        const hide = (): void => {
          gsap.set(el, { visibility: "hidden" });
        };
        if (reduce) gsap.to(el, { autoAlpha: 0, duration: DURATION.instant, onComplete: hide });
        else gsap.to(el, { clipPath: `circle(0px at ${x}px ${y}px)`, duration: DURATION.base, ease: EASE.inOut, onComplete: hide });
        originRef.current?.focus();
      }
    },
    { dependencies: [open], scope: root },
  );

  // Escape closes; Tab is trapped inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !root.current) return;
      const focusables = root.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      className="inverse page-x invisible fixed inset-0 z-[80] flex flex-col justify-between pt-[var(--nav-h)] pb-[var(--space-6)]"
    >
      <div className="flex items-center justify-between">
        <span className="label-mono !text-on-inverse-muted">./menu</span>
        <button type="button" onClick={onClose} className="label-mono rounded-full border border-inverse-rule px-3 py-1.5 !text-on-inverse">
          Close
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
          <li key={item.href} className="overflow-hidden">
            <TransitionLink
              data-menu-item
              href={item.href}
              onClick={onClose}
              className="flex items-baseline gap-4 text-[clamp(3rem,14vw,7rem)] leading-[0.95] font-semibold tracking-[-0.04em]"
            >
              <span className="label-mono !text-on-inverse-muted">({String(i + 1).padStart(2, "0")})</span>
              {item.label}
            </TransitionLink>
          </li>
        ))}
      </ul>

      <div className="label-mono flex flex-wrap items-center justify-between gap-4 !text-on-inverse-muted">
        <a data-menu-item href={`mailto:${site.email}`} className="!text-on-inverse">
          {site.email}
        </a>
        <a data-menu-item href={site.resume} download className="!text-on-inverse">
          Résumé ↓
        </a>
        <LiveClock />
        <ThemeToggle className="border-inverse-rule" />
      </div>
    </div>
  );
}
