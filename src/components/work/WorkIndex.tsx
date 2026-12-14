"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { CASE_HERO_RATIO, display } from "@/lib/constants";
import { Flip, gsap, useGSAP } from "@/lib/gsap";
import type { WorkItem } from "@/lib/work";
import { DURATION, EASE, MEDIA, STAGGER } from "@/motion.config";
import { TransitionLink } from "@/providers/TransitionProvider";

type View = "list" | "grid";
const ALL = "All";

/** Filterable work index with a list/grid toggle. Layout changes animate with GSAP Flip. */
export function WorkIndex({ items }: { items: WorkItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const [view, setView] = useState<View>("list");
  const [sector, setSector] = useState<string>(ALL);

  const sectors = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((i) => i.sector).filter((s) => !s.includes("{{TODO"))))],
    [items],
  );
  const visible = items.filter((i) => sector === ALL || i.sector === sector);

  const capture = (): void => {
    const els = root.current?.querySelectorAll("[data-flip-item]");
    if (els && !window.matchMedia(MEDIA.reduceMotion).matches) flipState.current = Flip.getState(els);
  };

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        duration: DURATION.base,
        ease: EASE.inOut,
        absolute: true,
        stagger: STAGGER.items / 2,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: DURATION.fast }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.94, duration: DURATION.fast }),
      });
    },
    { dependencies: [view, sector], scope: root },
  );

  return (
    <div ref={root}>
      <div className="mb-[var(--space-7)] flex flex-wrap items-center justify-between gap-4 border-y border-rule py-[var(--space-4)]">
        <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
          {sectors.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={sector === s}
              onClick={() => {
                capture();
                setSector(s);
              }}
              className="label-mono rounded-full border border-rule px-3 py-1.5 !text-fg aria-pressed:bg-fg aria-pressed:!text-bg"
            >
              {s}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Layout" className="label-mono flex gap-1 rounded-full border border-rule p-1">
          {(["list", "grid"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => {
                capture();
                setView(v);
              }}
              className="rounded-full px-3 py-1 !text-fg capitalize aria-pressed:bg-fg aria-pressed:!text-bg"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className={view === "grid" ? "grid gap-x-[var(--gutter)] gap-y-[var(--space-8)] md:grid-cols-2" : "flex flex-col"}>
        {visible.map((item) => {
          const live = item.status === "live";
          const number = String(items.indexOf(item) + 1).padStart(2, "0");
          const media = (
            <div
              data-card-image={item.slug}
              className={`relative overflow-hidden rounded-card border border-rule bg-[var(--paper-28)] ${view === "list" ? "w-[clamp(96px,14vw,180px)] shrink-0" : "w-full"}`}
              style={{ aspectRatio: `${CASE_HERO_RATIO}` }}
            >
              {item.thumb ? (
                <Image src={item.thumb} alt="" fill sizes={view === "grid" ? "(min-width: 768px) 50vw, 100vw" : "180px"} className="object-cover object-top transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-105" />
              ) : (
                <span className="label-mono absolute inset-0 flex items-center justify-center p-2 text-center">Coming soon</span>
              )}
            </div>
          );
          const body = (
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="label-mono">
                {number} · {display(item.sector)}
              </span>
              <span className="text-h3 font-semibold tracking-tight">
                <span className="draw-line">{item.title}</span>
              </span>
              <span className="max-w-[54ch] text-[0.95rem] text-muted">{item.summary}</span>
              <span className="label-mono">
                {display(item.scope)} · {display(item.duration)}
              </span>
            </div>
          );
          const cls = `group flex ${view === "list" ? "items-center gap-[var(--space-5)] border-b border-rule py-[var(--space-5)]" : "flex-col gap-[var(--space-4)]"}`;

          return (
            <li key={item.slug} data-flip-item data-flip-id={item.slug}>
              {live ? (
                <TransitionLink
                  href={`/work/${item.slug}`}
                  transitionTitle={item.title}
                  data-cursor="view"
                  getShared={() => {
                    const el = root.current?.querySelector<HTMLElement>(`[data-card-image="${item.slug}"]`);
                    return el ? { el, key: item.slug } : null;
                  }}
                  className={cls}
                >
                  {media}
                  {body}
                  <span className="label-mono hidden !text-fg md:block">View ↗</span>
                </TransitionLink>
              ) : (
                <div className={`${cls} opacity-60`}>
                  {media}
                  {body}
                  <span className="label-mono hidden md:block">Case study coming soon</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
