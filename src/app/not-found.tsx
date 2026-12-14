import type { Metadata } from "next";
import { NotFoundStar } from "@/components/ui/NotFoundStar";
import { site } from "@/lib/site";
import { TransitionLink } from "@/providers/TransitionProvider";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page-x flex min-h-svh flex-col justify-center pt-[var(--nav-h)] pb-[var(--space-8)]">
      <p className="label-mono">Error ./404</p>
      <h1 className="mt-[var(--space-4)] flex items-center text-display leading-[0.84] font-semibold tracking-[-0.055em]">
        <span>4</span>
        <NotFoundStar />
        <span>4</span>
        <span className="sr-only"> — page not found</span>
      </h1>
      <p className="mt-[var(--space-6)] max-w-[30ch] text-h3 leading-snug font-medium tracking-tight">
        This page isn&apos;t clear — so by my own rule, it isn&apos;t finished.
      </p>
      <p className="label-mono mt-[var(--space-4)]">— {site.principle.tagline}</p>
      <div className="mt-[var(--space-7)] flex flex-wrap gap-3">
        <TransitionLink href="/" className="inverse rounded-full px-6 py-3 font-medium !text-on-inverse">
          Back home
        </TransitionLink>
        <TransitionLink href="/work" className="rounded-full border border-rule px-6 py-3 font-medium">
          See the work
        </TransitionLink>
      </div>
    </section>
  );
}
