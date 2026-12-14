"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { TocItem } from "@/lib/work";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

/** Sticky table of contents with a per-section progress bar and active state. */
export function CaseToc({ items, readingMinutes }: { items: TocItem[]; readingMinutes: number }) {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      items.forEach((item) => {
        const section = document.getElementById(item.id);
        const bar = root.current?.querySelector<HTMLElement>(`[data-bar="${item.id}"]`);
        const link = root.current?.querySelector<HTMLElement>(`[data-link="${item.id}"]`);
        if (!section || !bar || !link) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
          onToggle: (self) => {
            if (self.isActive) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          },
          onLeave: () => gsap.set(bar, { scaleX: 1 }),
          onLeaveBack: () => gsap.set(bar, { scaleX: 0 }),
        });
      });
    },
    { scope: root, dependencies: [items] },
  );

  return (
    <nav ref={root} aria-label="Case study sections" className="sticky top-[calc(var(--nav-h)+var(--space-6))]">
      <p className="label-mono mb-[var(--space-4)]">Contents · {readingMinutes} min</p>
      <ol className="flex flex-col">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-link={item.id}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(`#${item.id}`, { offset: -80 });
                history.replaceState(null, "", `#${item.id}`);
              }}
              className="group flex flex-col gap-1.5 py-2 text-[0.9rem] text-muted transition-colors hover:text-fg aria-[current=location]:text-fg"
            >
              <span className="flex gap-3">
                <span className="font-mono text-[11px]">{item.index}</span>
                <span>{item.title}</span>
              </span>
              <span className="h-px w-full bg-rule" aria-hidden="true">
                <span data-bar={item.id} className="block h-px w-full origin-left scale-x-0 bg-fg" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
