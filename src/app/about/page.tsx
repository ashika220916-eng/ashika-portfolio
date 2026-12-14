import type { Metadata } from "next";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Process } from "@/components/home/Process";
import { SectionLabel } from "@/components/home/SectionLabel";
import { Toolkit } from "@/components/home/Toolkit";
import { Workshop } from "@/components/home/Workshop";
import { GlitchText } from "@/components/ui/GlitchText";
import { LiveClock } from "@/components/ui/LiveClock";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { education, process, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} — ${site.titleLong} in ${site.location.city}. Experience, process, education and résumé.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="page-x pt-[calc(var(--nav-h)+var(--space-8))] pb-[var(--space-9)]">
        <div className="label-mono mb-[var(--space-5)] flex flex-wrap justify-between gap-3">
          <span>./about</span>
          <span>
            {site.location.city} · {site.location.coordinates} · <LiveClock />
          </span>
        </div>
        <SplitHeading id="about-title" className="text-display leading-[0.84] font-semibold tracking-[-0.055em]">
          About
        </SplitHeading>

        <div className="grid-12 mt-[var(--space-8)] gap-y-[var(--space-6)]">
          <SectionLabel index="01" className="col-span-12 md:col-span-2">
            Log
          </SectionLabel>
          <div className="col-span-12 flex flex-col gap-[var(--space-6)] md:col-span-8">
            <p className="text-h2 leading-[1.15] font-medium tracking-[-0.025em]">
              I&apos;m {site.firstName}, a product designer based in {site.location.city}. {site.positioning}
            </p>
            <p className="max-w-[60ch] text-muted">{site.bio}</p>
            <p className="label-mono !text-fg">
              <GlitchText text="./clarity_over_decoration" />
            </p>
            {/* {{TODO: portrait photo — add /public/about/portrait.webp and render with <ImageReveal> here}} */}
            <div className="flex flex-wrap items-center gap-[var(--space-5)]">
              <Magnetic>
                <a
                  href={site.resume}
                  download
                  className="inverse inline-flex items-center gap-3 rounded-full px-6 py-4 font-medium !text-on-inverse"
                >
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
              <span className="label-mono">{site.status}</span>
            </div>
          </div>
        </div>
      </section>

      <Experience index="02" />

      <section data-section="(03) Education" aria-labelledby="education-title" className="page-x grid-12 relative z-10 bg-bg py-[var(--space-9)]">
        <SectionLabel index="03" className="col-span-12 mb-[var(--space-6)] md:col-span-2">
          Education
        </SectionLabel>
        <div className="col-span-12 md:col-span-10">
          <h2 id="education-title" className="sr-only">
            Education
          </h2>
          <ul className="border-t border-rule">
            {education.map((e) => (
              <li key={e.degree} className="grid gap-2 border-b border-rule py-[var(--space-5)] md:grid-cols-[1fr_1fr_auto] md:items-baseline">
                <span className="text-h3 font-semibold tracking-tight">{e.degree}</span>
                <span className="text-muted">{e.school}</span>
                <span className="label-mono">{e.years}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process index="04" />

      <section aria-label="Methods" className="page-x grid-12 relative z-10 bg-bg pb-[var(--space-9)]">
        <p className="label-mono col-span-12 mb-4 md:col-span-2">./methods</p>
        <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-10">
          {process.map((p) => (
            <li key={p} className="rounded-full border border-rule px-4 py-2">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <Workshop index="05" />
      <Toolkit index="06" />
      <Contact index="07" />
    </>
  );
}
