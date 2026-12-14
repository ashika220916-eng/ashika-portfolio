"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore, type MouseEvent } from "react";
import { THEME_STORAGE_KEY } from "@/lib/constants";
import { DURATION, MEDIA } from "@/motion.config";

type Theme = "light" | "dark";

const subscribe = (onChange: () => void): (() => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme => "light";

/** CSS easing equivalent of EASE.inOut for the Web Animations API. */
const WAAPI_EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";

/** Light/dark toggle with a circular View Transition reveal from the button (fallback: CSS colour fade). */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const apply = (value: Theme): void => {
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, value);
    } catch {
      /* private mode — theme still applies for this page view */
    }
  };

  const onClick = (event: MouseEvent<HTMLButtonElement>): void => {
    const reduce = window.matchMedia(MEDIA.reduceMotion).matches;
    if (!document.startViewTransition || reduce) {
      apply(next);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => apply(next));
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: DURATION.slow * 1000, easing: WAAPI_EASE_IN_OUT, pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${next} theme`}
      className={`inline-flex size-9 items-center justify-center rounded-full border border-rule transition-colors hover:bg-fg hover:text-bg ${className ?? ""}`}
    >
      {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}
