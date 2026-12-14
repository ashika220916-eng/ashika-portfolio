import { SectionLabel } from "@/components/home/SectionLabel";
import { HoldToSayHi } from "@/components/home/HoldToSayHi";
import { LiveClock } from "@/components/ui/LiveClock";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { site } from "@/lib/site";

export function Contact({ index = "08" }: { index?: string }) {
  return (
    <section
      id="contact"
      data-section={`(${index}) Contact`}
      aria-labelledby="contact-title"
      className="inverse relative z-10 overflow-hidden rounded-b-[calc(var(--radius)*2)] py-[var(--space-10)] shadow-[0_1px_0_var(--inverse-rule)]"
    >
      <div className="page-x grid-12 gap-y-[var(--space-7)]">
        <SectionLabel index={index} className="col-span-12 !text-on-inverse-muted md:col-span-2">
          Contact
        </SectionLabel>

        <div className="col-span-12 md:col-span-10">
          <p className="label-mono !text-on-inverse-muted">
            Based in {site.location.city} · <LiveClock />
          </p>
          <h2 id="contact-title" className="mt-[var(--space-5)]">
            <Magnetic strength={0.12}>
              <span className="block text-[clamp(4.5rem,15vw,15rem)] leading-[0.85] font-semibold tracking-[-0.06em]">
                Let&apos;s talk
              </span>
            </Magnetic>
          </h2>
          <p className="mt-[var(--space-6)] max-w-[44ch] text-on-inverse-muted">{site.status}.</p>
        </div>

        <div className="col-span-12 flex flex-wrap items-center gap-[var(--space-7)] md:col-span-10 md:col-start-3">
          <Magnetic>
            <HoldToSayHi />
          </Magnetic>
          <div className="flex flex-col gap-3">
            <span className="label-mono !text-on-inverse-muted">or write directly</span>
            <a href={`mailto:${site.email}`} className="draw-line text-h3 font-medium break-all">
              {site.email}
            </a>
            <div className="label-mono flex gap-6">
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="!text-on-inverse">
                <ScrambleText text="LinkedIn ↗" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={site.resume} download className="!text-on-inverse">
                <ScrambleText text="Résumé ↓" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
