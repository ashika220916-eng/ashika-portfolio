import { BackToTop } from "@/components/ui/BackToTop";
import { LiveClock } from "@/components/ui/LiveClock";
import { site } from "@/lib/site";

/**
 * Curtain-reveal footer: it is `sticky; bottom: 0` underneath <main> (which has a solid bg and a
 * higher z-index), so scrolling to the end slides the page up and uncovers the footer.
 * Sticky is only applied when the viewport is tall enough to contain the whole footer.
 */
export function Footer() {
  return (
    <footer className="inverse relative z-0 flex flex-col justify-between overflow-hidden pt-[var(--space-10)] [@media(min-height:720px)]:sticky [@media(min-height:720px)]:bottom-0">
      <div className="page-x grid-12 gap-y-[var(--space-7)]">
        <p className="col-span-12 text-h2 leading-[1.05] font-medium tracking-tight md:col-span-7">
          Thank you for scrolling <span aria-hidden="true">✳</span>
        </p>

        <div className="col-span-12 grid grid-cols-1 gap-[var(--space-6)] sm:grid-cols-2 md:col-span-5 md:col-start-8">
          <div className="flex flex-col gap-2">
            <span className="label-mono !text-on-inverse-muted">./contact</span>
            <a href={`mailto:${site.email}`} className="w-fit break-all underline-offset-4 hover:underline">
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="label-mono !text-on-inverse-muted">./elsewhere</span>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit underline-offset-4 hover:underline"
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.resume} download className="w-fit underline-offset-4 hover:underline">
              Résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-[var(--space-9)]">
        <div className="page-x label-mono flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-inverse-rule py-[var(--space-5)] !text-on-inverse-muted">
          <span>
            © {site.copyrightYear} {site.name} — {site.location.city}
          </span>
          <LiveClock />
          <span>{site.location.coordinates}</span>
          <BackToTop className="label-mono !text-on-inverse underline-offset-4 hover:underline" />
        </div>

        {/* Large wordmark — decorative; the name is already announced above. */}
        <p
          aria-hidden="true"
          className="pb-[0.06em] text-center text-[14.6vw] leading-[0.8] font-semibold tracking-[-0.05em] whitespace-nowrap select-none"
        >
          {site.name}
        </p>
      </div>
    </footer>
  );
}
