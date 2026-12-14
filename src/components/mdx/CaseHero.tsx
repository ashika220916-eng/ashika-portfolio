import { MetaGrid } from "@/components/mdx/blocks";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { getAsset } from "@/lib/assets";
import { CASE_HERO_RATIO } from "@/lib/constants";
import type { CaseStudy } from "@/lib/work";

/** Case-study opener. The cover is the destination of the shared-element transition from work lists. */
export function CaseHero({ study }: { study: CaseStudy }) {
  const fm = study.frontmatter;
  const cover = getAsset(fm.cover);

  return (
    <header className="page-x pt-[calc(var(--nav-h)+var(--space-8))]">
      <div className="label-mono mb-[var(--space-6)] flex flex-wrap justify-between gap-3">
        <span>{fm.kicker} ./{study.slug}</span>
        <span>{study.readingMinutes} min read</span>
      </div>
      <SplitHeading className="max-w-[14ch] text-h1 leading-[0.92] font-semibold tracking-[-0.045em]">{fm.title}</SplitHeading>
      <p className="mt-[var(--space-6)] max-w-[52ch] text-[clamp(1.15rem,1.6vw,1.4rem)] leading-snug text-muted">{fm.hook}</p>
      <div className="mt-[var(--space-7)]">
        <MetaGrid items={fm.meta} />
      </div>
      <ImageReveal
        src={fm.cover}
        alt={fm.coverAlt}
        width={cover?.width ?? 1600}
        height={cover?.height ?? 1000}
        aspect={CASE_HERO_RATIO}
        objectPosition="top"
        priority
        sizes="100vw"
        sharedTarget={study.slug}
        className="mt-[var(--space-8)]"
      />
    </header>
  );
}
