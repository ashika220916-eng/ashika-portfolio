"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu } from "@/components/layout/Menu";
import { RollingText } from "@/components/ui/RollingText";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { nav, site } from "@/lib/site";
import { DURATION, EASE, MEDIA } from "@/motion.config";
import { TransitionLink } from "@/providers/TransitionProvider";

/**
 * Hides on scroll down, returns on scroll up. Mono `Scroll 042%` readout and the label of the
 * section currently in view (any element with `data-section="…"`).
 */
export function Nav() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const section = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const isActive = (href: string): boolean =>
    href.startsWith("/#") ? false : pathname === href || pathname.startsWith(`${href}/`);

  useGSAP(
    () => {
      const el = header.current;
      if (!el) return;
      const reduce = window.matchMedia(MEDIA.reduceMotion).matches;
      let hidden = false;

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (progress.current) progress.current.textContent = String(Math.round(self.progress * 100)).padStart(3, "0");
          const shouldHide = self.direction === 1 && self.scroll() > window.innerHeight * 0.4;
          if (shouldHide !== hidden) {
            hidden = shouldHide;
            gsap.to(el, {
              yPercent: hidden ? -110 : 0,
              duration: reduce ? 0 : DURATION.fast,
              ease: EASE.out,
              overwrite: true,
            });
          }
        },
      });

      document.querySelectorAll<HTMLElement>("[data-section]").forEach((s) => {
        ScrollTrigger.create({
          trigger: s,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive && section.current) section.current.textContent = s.dataset.section ?? "";
          },
        });
      });
      gsap.set(el, { yPercent: 0 });
      if (section.current) section.current.textContent = "";
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <>
      <header ref={header} className="page-x fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] bg-frost backdrop-blur-md">
        <nav aria-label="Primary" className="grid-12 h-full items-center">
          <TransitionLink
            href="/"
            className="roll-host col-span-6 flex items-baseline gap-3 md:col-span-4"
            aria-label={`${site.name} — home`}
          >
            <span className="font-medium tracking-tight">
              <RollingText text={site.name} />
            </span>
            <span className="label-mono hidden xl:inline">Portfolio ./{site.copyrightYear}</span>
          </TransitionLink>

          <div className="label-mono col-span-2 hidden items-center gap-3 lg:flex" aria-hidden="true">
            <span>
              Scroll <span ref={progress}>000</span>%
            </span>
            <span ref={section} className="text-fg" />
          </div>

          <ul className="label-mono col-span-6 flex items-center justify-end gap-4 md:col-span-8 lg:col-span-6 lg:gap-7">
            {nav.map((item) => (
              <li key={item.href} className="hidden md:block">
                <TransitionLink
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="roll-host relative text-fg after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-[var(--dur-fast)] aria-[current=page]:after:scale-x-100"
                >
                  <RollingText text={item.label} />
                </TransitionLink>
              </li>
            ))}
            <li className="hidden sm:block">
              <a
                href={site.resume}
                download
                className="roll-host inverse inline-block rounded-full px-3 py-1.5 !text-on-inverse"
              >
                <RollingText text="Résumé ↓" />
              </a>
            </li>
            <li>
              <ThemeToggle />
            </li>
            <li className="md:hidden">
              <button
                ref={menuButton}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                onClick={() => setMenuOpen(true)}
                className="inverse rounded-full px-3 py-1.5 !text-on-inverse"
              >
                Menu
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} originRef={menuButton} />
    </>
  );
}
