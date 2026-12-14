"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type AnchorHTMLAttributes,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Flip, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";
import { DURATION, EASE } from "@/motion.config";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

type SharedElement = {
  /** The element to fly (usually the image wrapper of a hover preview or card). */
  el: HTMLElement;
  /** Matches `data-shared-target="<key>"` on the destination page. */
  key: string;
};

type NavigateOptions = { title?: string; shared?: SharedElement };

type TransitionContextValue = {
  navigate: (href: string, options?: NavigateOptions) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

const ROUTE_TITLES: Record<string, string> = { "/": "Home", "/work": "Work", "/about": "About" };
const TARGET_WAIT_FRAMES = 90;
const NAV_TIMEOUT_MS = 4000;

const titleFor = (href: string): string => {
  const path = href.split("#")[0]?.split("?")[0] ?? href;
  return ROUTE_TITLES[path] ?? path.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "";
};

function waitForElement(selector: string): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    let frames = 0;
    const check = (): void => {
      const el = document.querySelector<HTMLElement>(selector);
      if (el || frames > TARGET_WAIT_FRAMES) return resolve(el);
      frames += 1;
      requestAnimationFrame(check);
    };
    check();
  });
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const { stop, start, scrollTo } = useSmoothScroll();

  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const pending = useRef<{ href: string; shared?: { clone: HTMLElement; key: string; source: HTMLElement } } | null>(
    null,
  );
  const timeout = useRef<number | null>(null);

  const finish = useCallback(() => {
    pending.current = null;
    if (timeout.current) window.clearTimeout(timeout.current);
    start();
  }, [start]);

  const navigate = useCallback<TransitionContextValue["navigate"]>(
    (href, options = {}) => {
      if (pending.current) return;
      const targetPath = href.split("#")[0] ?? href;
      if (targetPath === pathname) {
        if (href.includes("#")) scrollTo(`#${href.split("#")[1] ?? ""}`);
        else scrollTo(0);
        return;
      }
      if (reducedMotion) {
        router.push(href, { scroll: true });
        return;
      }

      stop();
      timeout.current = window.setTimeout(() => {
        // Safety: navigation never committed — restore the page.
        gsap.set(panelRef.current, { yPercent: 100 });
        gsap.set("#main", { autoAlpha: 1 });
        layerRef.current?.replaceChildren();
        finish();
      }, NAV_TIMEOUT_MS);

      const { shared } = options;
      if (shared && layerRef.current) {
        const rect = shared.el.getBoundingClientRect();
        const clone = shared.el.cloneNode(true) as HTMLElement;
        Object.assign(clone.style, {
          position: "fixed",
          left: `${rect.left}px`,
          top: `${rect.top}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
          margin: "0",
          transform: "none",
          clipPath: "none",
          opacity: "1",
          visibility: "visible",
        });
        layerRef.current.appendChild(clone);
        pending.current = { href, shared: { clone, key: shared.key, source: shared.el } };
        gsap.set(shared.el, { autoAlpha: 0 });
        gsap.to("#main", {
          autoAlpha: 0,
          duration: DURATION.fast,
          ease: EASE.inOut,
          onComplete: () => router.push(href, { scroll: false }),
        });
        return;
      }

      pending.current = { href };
      if (titleRef.current) titleRef.current.textContent = options.title ?? titleFor(href);
      gsap
        .timeline({ onComplete: () => router.push(href, { scroll: false }) })
        .fromTo(panelRef.current, { yPercent: 100 }, { yPercent: 0, duration: DURATION.base, ease: EASE.inOut })
        .fromTo(titleRef.current, { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: DURATION.fast }, "-=0.3");
    },
    [pathname, reducedMotion, router, scrollTo, stop, finish],
  );

  // Enter animation once the new route has committed.
  useEffect(() => {
    const job = pending.current;
    if (!job) return;
    const hash = job.href.split("#")[1];
    window.scrollTo(0, 0);
    scrollTo(0, { immediate: true });
    // Anchor targets (e.g. /#contact) — jump once the new page has laid out.
    if (hash) requestAnimationFrame(() => scrollTo(`#${hash}`, { immediate: true }));

    if (job.shared) {
      const { clone, key } = job.shared;
      void waitForElement(`[data-shared-target="${key}"]`).then((target) => {
        gsap.to("#main", { autoAlpha: 1, duration: DURATION.base, ease: EASE.out });
        if (!target) {
          clone.remove();
          finish();
          return;
        }
        gsap.set(target, { autoAlpha: 0 });
        Flip.fit(clone, target, {
          scale: true,
          duration: DURATION.slow,
          ease: EASE.inOut,
          onComplete: () => {
            gsap.set(target, { autoAlpha: 1 });
            gsap.to(clone, { autoAlpha: 0, duration: DURATION.fast, onComplete: () => clone.remove() });
            finish();
          },
        });
      });
      return;
    }

    gsap
      .timeline({ onComplete: finish, delay: 0.1 })
      .to(titleRef.current, { autoAlpha: 0, yPercent: -60, duration: DURATION.fast, ease: EASE.inOut })
      .to(panelRef.current, { yPercent: 100, duration: DURATION.base, ease: EASE.inOut }, "<0.1");
  }, [pathname, finish, scrollTo]);

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        ref={panelRef}
        aria-hidden="true"
        className="inverse pointer-events-none fixed inset-0 z-[85] flex translate-y-full items-center justify-center"
      >
        <span ref={titleRef} className="label-mono invisible !text-on-inverse">
          &nbsp;
        </span>
      </div>
      <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[86]" />
    </TransitionContext.Provider>
  );
}

export function useTransitionRouter(): TransitionContextValue {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransitionRouter must be used inside <TransitionProvider>");
  return ctx;
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    transitionTitle?: string;
    /** Return the element to fly into the next page, or null for the panel transition. */
    getShared?: () => SharedElement | null;
  };

/** Drop-in <Link> that plays the page transition. Modifier-clicks behave natively. */
export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(function TransitionLink(
  { href, transitionTitle, getShared, onClick, children, ...rest },
  ref,
) {
  const { navigate } = useTransitionRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank" ||
      !href.startsWith("/")
    ) {
      return;
    }
    event.preventDefault();
    navigate(href, { title: transitionTitle, shared: getShared?.() ?? undefined });
  };

  return (
    <Link ref={ref} href={href} onClick={handleClick} {...rest}>
      {children as ReactNode}
    </Link>
  );
});
