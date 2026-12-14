"use client";

import Image from "next/image";
import { useRef } from "react";
import { SectionLabel } from "@/components/home/SectionLabel";
import { CASE_HERO_RATIO, display } from "@/lib/constants";
import { gsap, useGSAP } from "@/lib/gsap";
import type { WorkItem } from "@/lib/work";
import { DURATION, EASE, MEDIA, QUICK_TO, STAGGER } from "@/motion.config";
import { TransitionLink } from "@/providers/TransitionProvider";

/** Preview box (px) — same ratio as the case-study hero for the shared-element flight. */
const PREVIEW = { width: 380, ratio: CASE_HERO_RATIO } as const;

export function SelectedWork({ items, headingLevel = 2 }: { items: WorkItem[]; headingLevel?: 2 | 3 }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const H = `h${headingLevel}` as const;

  useGSAP(
    () => {
      const el = root.current;
      const box = preview.current;
      if (!el || !box) return;
      const mm = gsap.matchMedia();

      mm.add(MEDIA.motionOK, () => {
        gsap.from(el.querySelectorAll("[data-row]"), {
          yPercent: 40,
          autoAlpha: 0,
          duration: DURATION.base,
          ease: EASE.out,
          stagger: STAGGER.rows,
          scrollTrigger: { trigger: el.querySelector("[data-rows]"), start: "top 80%", once: true },
        });
      });

      mm.add(MEDIA.desktopMotion, () => {
        const xTo = gsap.quickTo(box, "x", QUICK_TO.follower);
        const yTo = gsap.quickTo(box, "y", QUICK_TO.follower);
        const rows = el.querySelectorAll<HTMLElement>("[data-row]");
        const slides = box.querySelectorAll<HTMLElement>("[data-slide]");
        let shown = false;

        const onMove = (e: PointerEvent): void => {
          xTo(e.clientX);
          yTo(e.clientY);
        };
        const show = (index: number): void => {
          slides.forEach((s, i) => gsap.set(s, { autoAlpha: i === index ? 1 : 0 }));
          box.dataset.active = String(index);
          if (shown) return;
          shown = true;
          gsap.to(box, {
            clipPath: "inset(0% 0% 0% 0% round 14px)",
            scale: 1,
            duration: DURATION.fast,
            ease: EASE.out,
            overwrite: "auto",
          });
        };
        const hide = (): void => {
          shown = false;
          gsap.to(box, {
            clipPath: "inset(50% 50% 50% 50% round 14px)",
            scale: 0.8,
            duration: DURATION.fast,
            ease: EASE.inOut,
            overwrite: "auto",
          });
        };

        gsap.set(box, { clipPath: "inset(50% 50% 50% 50% round 14px)", scale: 0.8 });
        const listeners: Array<[HTMLElement, () => void]> = [];
        rows.forEach((row, i) => {
          const enter = (): void => show(i);
          row.addEventListener("pointerenter", enter);
          listeners.push([row, enter]);
        });
        const list = el.querySelector<HTMLElement>("[data-rows]");
        list?.addEventListener("pointerleave", hide);
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
          listeners.forEach(([row, fn]) => row.removeEventListener("pointerenter", fn));
          list?.removeEventListener("pointerleave", hide);
          window.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: root },
  );

  /** Shared element: the floating preview on desktop, the card image on mobile. */
  const sharedFor = (slug: string, index: number) => () => {
    const box = preview.current;
    const isDesktop = window.matchMedia(MEDIA.desktopMotion).matches;
    if (isDesktop && box?.dataset.active === String(index)) {
      const slide = box.querySelector<HTMLElement>(`[data-slide="${index}"]`);
      return slide ? { el: slide, key: slug } : null;
    }
    const card = root.current?.querySelector<HTMLElement>(`[data-card-image="${slug}"]`);
    return card && card.offsetParent ? { el: card, key: slug } : null;
  };

  return (
    <section
      ref={root}
      id="work"
      data-section="(03) Work"
      aria-labelledby="work-title"
      className="page-x relative z-10 bg-bg py-[var(--space-10)]"
    >
      <div className="grid-12 mb-[var(--space-7)] items-end gap-y-[var(--space-4)]">
        <SectionLabel index="03" className="col-span-12 md:col-span-2">
          Work
        </SectionLabel>
        <H id="work-title" className="col-span-12 text-h1 leading-none font-semibold tracking-[-0.04em] md:col-span-7">
          Selected work
        </H>
        <p className="label-mono col-span-12 md:col-span-3 md:text-right">
          Index (01 — {String(items.length).padStart(2, "0")})
        </p>
      </div>

      {/* Column headers (desktop) */}
      <div className="grid-12 label-mono hidden border-b border-rule pb-3 md:grid" aria-hidden="true">
        <span className="col-span-5">Project</span>
        <span className="col-span-3">Sector</span>
        <span className="col-span-2">Scope</span>
        <span className="col-span-1">Duration</span>
        <span className="col-span-1 text-right">↗</span>
      </div>

      <ul data-rows className="flex flex-col gap-[var(--space-7)] md:gap-0">
        {items.map((item, i) => {
          const number = String(i + 1).padStart(2, "0");
          const live = item.status === "live";
          const rowInner = (
            <>
              {/* Mobile card image */}
              <div
                data-card-image={item.slug}
                className="relative mb-[var(--space-4)] overflow-hidden rounded-card border border-rule bg-[var(--paper-28)] md:hidden"
                style={{ aspectRatio: `${PREVIEW.ratio}` }}
              >
                {item.thumb ? (
                  <Image src={item.thumb} alt="" fill sizes="100vw" className="object-cover object-top" />
                ) : (
                  <div className="label-mono flex h-full items-center justify-center">Case study coming soon</div>
                )}
              </div>

              <div className="grid-12 items-baseline gap-y-2 py-[var(--space-5)] transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] md:group-hover:translate-x-3">
                <span className="col-span-12 flex items-baseline gap-4 md:col-span-5">
                  <span className="label-mono w-8 shrink-0 group-hover:!text-on-inverse-muted">{number}</span>
                  <span className="draw-line text-h3 font-medium tracking-tight">{item.title}</span>
                </span>
                <span className="label-mono col-span-6 group-hover:!text-on-inverse-muted md:col-span-3">
                  {display(item.sector)}
                </span>
                <span className="label-mono col-span-6 group-hover:!text-on-inverse-muted md:col-span-2">
                  {display(item.scope)}
                </span>
                <span className="label-mono col-span-6 group-hover:!text-on-inverse-muted md:col-span-1">
                  {display(item.duration)}
                </span>
                <span className="label-mono col-span-6 text-right !text-fg group-hover:!text-on-inverse md:col-span-1">
                  {live ? "View ↗" : "Soon"}
                </span>
              </div>
            </>
          );

          return (
            <li key={item.slug} data-row className="md:border-b md:border-rule">
              {live ? (
                <TransitionLink
                  href={`/work/${item.slug}`}
                  transitionTitle={item.title}
                  getShared={sharedFor(item.slug, i)}
                  data-cursor="view"
                  className="group block md:-mx-[var(--space-4)] md:px-[var(--space-4)] md:hover:bg-inverse md:hover:text-on-inverse md:focus-visible:bg-inverse md:focus-visible:text-on-inverse"
                  aria-label={`${item.title} — ${item.sector}. View case study`}
                >
                  {rowInner}
                </TransitionLink>
              ) : (
                <div className="group block opacity-60 md:-mx-[var(--space-4)] md:px-[var(--space-4)]" aria-label={`${item.title} — case study coming soon`}>
                  {rowInner}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-[var(--space-7)] flex justify-end">
        <TransitionLink href="/work" className="draw-line text-h3 font-medium tracking-tight">
          See all work &amp; case studies →
        </TransitionLink>
      </div>

      {/* Floating hover preview (desktop) */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block"
        style={{
          width: PREVIEW.width,
          aspectRatio: `${PREVIEW.ratio}`,
          marginLeft: -PREVIEW.width / 2,
          marginTop: -PREVIEW.width / PREVIEW.ratio / 2,
          clipPath: "inset(50% 50% 50% 50% round 14px)",
        }}
      >
        {items.map((item, i) => (
          <div key={item.slug} data-slide={i} className="invisible absolute inset-0 overflow-hidden rounded-card bg-inverse">
            {item.thumb ? (
              <Image src={item.thumb} alt="" fill sizes={`${PREVIEW.width}px`} className="object-cover object-top" />
            ) : (
              <div className="label-mono flex h-full items-center justify-center !text-on-inverse">Case study coming soon</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
