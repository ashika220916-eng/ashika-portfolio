import { BeforeAfterSlider } from "@/components/mdx/BeforeAfterSlider";
import { getAsset } from "@/lib/assets";

type BeforeAfterProps = {
  /** e.g. "A · Excel spreadsheet → CMS list view" */
  title: string;
  /** e.g. "Master: JB Design" */
  master?: string;
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
};

/** Server wrapper: resolves alt text from the asset manifest, then renders the interactive slider. */
export function BeforeAfter({ title, master, before, after, beforeLabel, afterLabel, caption }: BeforeAfterProps) {
  const b = getAsset(before);
  const a = getAsset(after);
  return (
    <figure className="flex flex-col gap-[var(--space-4)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-h3 font-semibold tracking-tight">{title}</h3>
        {master ? <span className="label-mono">{master}</span> : null}
      </div>
      <BeforeAfterSlider
        before={{ src: before, alt: b?.alt ?? "Before" }}
        after={{ src: after, alt: a?.alt ?? "After" }}
        beforeLabel={beforeLabel}
        afterLabel={afterLabel}
      />
      {caption ? <figcaption className="max-w-[68ch] text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
