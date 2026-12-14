"use client";

import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

export function BackToTop({ className }: { className?: string }) {
  const { scrollTo } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => {
        scrollTo(0);
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={className}
    >
      Back to top <span aria-hidden="true">↑</span>
    </button>
  );
}
