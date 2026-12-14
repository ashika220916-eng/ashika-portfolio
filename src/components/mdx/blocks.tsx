/**
 * Server-rendered MDX building blocks for case studies.
 * Brand colours (e.g. BeeHub #F57F17) only ever appear *inside* content — swatches, specimens, demos.
 */
import type { ReactNode } from "react";
import { ColorSwatch } from "@/components/mdx/ColorSwatch";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { CountUp } from "@/components/ui/CountUp";
import { getAsset } from "@/lib/assets";
import { inter } from "@/lib/fonts";
import { sectionId, type MetaItem } from "@/lib/work";

/* ---------- Layout ---------- */

type SectionProps = { index: string; title: string; heading?: string; children: ReactNode };

/** Numbered case-study section. `title` feeds the table of contents; `heading` is the big line. */
export function Section({ index, title, heading, children }: SectionProps) {
  const id = sectionId(title);
  return (
    <section
      id={id}
      data-toc-section={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-[calc(var(--nav-h)+var(--space-6))] border-t border-rule py-[var(--space-9)] first:border-t-0 first:pt-0"
    >
      <p className="label-mono mb-[var(--space-4)]">
        ({index}) {title}
      </p>
      <h2 id={`${id}-h`} className="mb-[var(--space-6)] max-w-[22ch] text-h2 leading-[1.05] font-semibold tracking-[-0.03em]">
        {heading ?? title}
      </h2>
      <div className="flex flex-col gap-[var(--space-6)]">{children}</div>
    </section>
  );
}

export function MetaGrid({ items }: { items: MetaItem[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-[var(--space-5)] border-t border-rule pt-[var(--space-5)] md:grid-cols-3 lg:grid-cols-6">
      {items.map((m) => (
        <div key={m.label} className="flex flex-col gap-1">
          <dt className="label-mono">{m.label}</dt>
          <dd className="text-[0.95rem] leading-snug font-medium">
            {m.value}
            {m.note ? <span className="mt-1 block text-[0.85rem] font-normal text-muted">{m.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type Stat = { value: number; suffix?: string; label: string };

export function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <ul className="grid grid-cols-2 border-t border-l border-rule md:grid-cols-3">
      {stats.map((s) => (
        <li key={s.label} className="flex flex-col gap-2 border-r border-b border-rule p-[var(--space-5)]">
          <CountUp value={s.value} suffix={s.suffix} className="text-[clamp(2.5rem,5vw,4rem)] leading-none font-semibold tracking-[-0.04em]" />
          <span className="label-mono">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Callout({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <figure className="inverse rounded-card p-[clamp(24px,4vw,48px)]">
      <span aria-hidden="true" className="block text-4xl leading-none">
        ✳
      </span>
      <blockquote className="mt-[var(--space-4)] text-h3 leading-snug font-medium tracking-tight">{children}</blockquote>
      {cite ? <figcaption className="label-mono mt-[var(--space-5)] !text-on-inverse-muted">— {cite}</figcaption> : null}
    </figure>
  );
}

/** Grid of small titled cards (overview notes, outcomes, learnings). */
export function CardGrid({ items, columns = 3 }: { items: { title: string; body: string }[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-[var(--gutter)] ${cols}`}>
      {items.map((it) => (
        <li key={it.title} className="flex flex-col gap-2 rounded-card border border-rule p-[var(--space-5)]">
          <h3 className="font-semibold tracking-tight">{it.title}</h3>
          <p className="text-[0.95rem] text-muted">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="grid gap-x-[var(--gutter)] md:grid-cols-2">
      {steps.map((step, i) => (
        <li key={step} className="flex items-baseline gap-4 border-b border-rule py-[var(--space-5)]">
          <span className="label-mono w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[1.15rem] font-medium tracking-tight">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function Principles({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-[var(--gutter)] md:grid-cols-2">
      {items.map((p, i) => (
        <li key={p.title} className="flex min-h-[220px] flex-col justify-between gap-6 rounded-card bg-[var(--ink-10)] p-[var(--space-6)] dark:bg-[#f3f2ee0d]">
          <span className="text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.04em]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-h3 font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-muted">{p.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Numbered annotation list (e.g. components on a screen). */
export function NumberedList({ items, title }: { items: string[]; title?: string }) {
  return (
    <div>
      {title ? <p className="label-mono mb-3">{title}</p> : null}
      <ol className="grid grid-cols-1 gap-x-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-3 border-b border-rule py-3">
            <span className="inverse inline-flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px]">
              {i + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <div>
      {label ? <p className="label-mono mb-3">{label}</p> : null}
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => (
          <li key={c} className="rounded-full border border-rule px-4 py-2 text-[0.95rem]">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Library index — featured items are filled ink. */
export function LibraryIndex({ items, featured, note }: { items: string[]; featured: string[]; note?: string }) {
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isFeatured = featured.includes(item);
          return (
            <li
              key={item}
              className={`rounded-full px-4 py-2 text-[0.95rem] ${isFeatured ? "inverse" : "border border-rule"}`}
            >
              {item}
              {isFeatured ? <span className="sr-only"> (featured)</span> : null}
            </li>
          );
        })}
      </ul>
      {note ? <p className="label-mono mt-4">● {note}</p> : null}
    </div>
  );
}

/* ---------- Images ---------- */

type CaseImageProps = {
  src: string;
  caption?: string;
  alt?: string;
  speed?: number;
  frame?: "plain" | "card";
  aspect?: number;
  objectPosition?: string;
  className?: string;
};

/** ImageReveal with width/height/alt pulled from the asset manifest. */
export function CaseImage({ src, caption, alt, speed, frame = "card", aspect, objectPosition, className }: CaseImageProps) {
  const asset = getAsset(src);
  return (
    <ImageReveal
      src={src}
      alt={alt ?? asset?.alt ?? ""}
      width={asset?.width ?? 1600}
      height={asset?.height ?? 1000}
      caption={caption}
      speed={speed}
      frame={frame}
      aspect={aspect}
      objectPosition={objectPosition}
      className={className}
    />
  );
}

export function Gallery({ children, columns = 2 }: { children: ReactNode; columns?: 2 | 3 }) {
  return <div className={`grid items-start gap-[var(--gutter)] ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>{children}</div>;
}

/* ---------- Design-system specimens ---------- */

type Swatch = { hex: string; name: string; role?: string; usage?: string };

export function SwatchGrid({ swatches, title }: { swatches: Swatch[]; title?: string }) {
  return (
    <div>
      {title ? <p className="label-mono mb-3">{title}</p> : null}
      <ul className="grid grid-cols-2 gap-[var(--gutter)] md:grid-cols-3 xl:grid-cols-4">
        {swatches.map((s) => (
          <li key={s.hex + s.name}>
            <ColorSwatch {...s} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Semantic scale: muted → dark in one row. */
export function ColorScale({ name, steps, usage }: { name: string; steps: { label: string; hex: string }[]; usage: string }) {
  return (
    <div className="grid gap-3 border-t border-rule pt-[var(--space-5)] md:grid-cols-[180px_1fr]">
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="mt-1 text-[0.9rem] text-muted">{usage}</p>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {steps.map((s) => (
          <li key={s.hex}>
            <ColorSwatch hex={s.hex} name={s.label} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}

type Specimen = { label: string; sample: string; size: number; weight: number; meta: string };

/** Live Inter specimens rendered at their real sizes. */
export function TypeSpecimen({ specimens }: { specimens: Specimen[] }) {
  return (
    <div className={`${inter.className} overflow-hidden rounded-card border border-rule bg-[#fbfaf8] text-[#1F1E1E]`}>
      <div className="grid gap-[var(--space-6)] border-b border-[#e8e2da] p-[var(--space-6)] md:grid-cols-[auto_1fr]">
        <span className="text-[clamp(5rem,10vw,8rem)] leading-none font-bold tracking-tight">Ag</span>
        <div className="flex flex-col justify-end gap-1 text-[#5B5654]">
          <span className="font-mono text-[11px] tracking-wider text-[#7E7E7E] uppercase">Typeface · Inter</span>
          <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
          <span>abcdefghijklmnopqrstuvwxyz</span>
          <span>0123456789 !@#$%^&amp;*()</span>
          <span className="mt-2 flex gap-5 text-[#1F1E1E]">
            <span className="font-normal">Aa Regular</span>
            <span className="font-medium">Aa Medium</span>
            <span className="font-semibold">Aa Semi-bold</span>
            <span className="font-bold">Aa Bold</span>
          </span>
        </div>
      </div>
      <ul>
        {specimens.map((s) => (
          <li
            key={s.label + s.size + s.weight + s.sample}
            className="grid grid-cols-[90px_1fr_auto] items-baseline gap-4 border-b border-[#f0f0f0] px-[var(--space-6)] py-3 last:border-b-0"
          >
            <span className="font-mono text-[11px] tracking-wider text-[#7E7E7E] uppercase">{s.label}</span>
            <span className="truncate" style={{ fontSize: s.size, fontWeight: s.weight, lineHeight: 1.25 }}>
              {s.sample}
            </span>
            <span className="font-mono text-[11px] text-[#7E7E7E]">{s.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The 1440 desktop shell drawn to scale: 80 top bar / 248 sidebar / 20 gutters / 1152 content. */
export function GridDiagram({ canvas = 1440, topBar = 80, sidebar = 248, gutter = 20, content = 1152 }: Record<string, number>) {
  /** Reference canvas height for the vertical axis (1440 × 900 frame). */
  const frameHeight = 900;
  const pct = (n: number): string => `${(n / canvas) * 100}%`;
  const pctH = (n: number): string => `${(n / frameHeight) * 100}%`;
  return (
    <figure className="flex flex-col gap-4">
      <div
        role="img"
        aria-label={`Desktop shell ${canvas}px: top bar ${topBar}px, sidebar ${sidebar}px, ${gutter}px gutters, ${content}px content area`}
        className="relative overflow-hidden rounded-card border border-fg font-mono text-[11px] tracking-wider uppercase"
        style={{ aspectRatio: `${canvas} / ${frameHeight}` }}
      >
        <div className="inverse absolute inset-x-0 top-0 flex items-center px-3" style={{ height: pctH(topBar) }}>
          Top bar · {topBar}
        </div>
        <div
          className="absolute bottom-0 left-0 flex items-start border-r border-fg bg-[var(--ink-10)] p-3 dark:bg-[#f3f2ee14]"
          style={{ top: pctH(topBar), width: pct(sidebar) }}
        >
          Sidebar · {sidebar}
        </div>
        <div
          className="absolute bottom-0 flex items-center justify-center border-x border-dashed border-fg/40"
          style={{ top: pctH(topBar), left: pct(sidebar + gutter), width: pct(content) }}
        >
          <span className="rounded-full border border-fg bg-bg px-3 py-1">Content · {content}</span>
        </div>
        {[sidebar, sidebar + gutter + content].map((x) => (
          <div
            key={x}
            className="absolute bottom-0 flex items-end justify-center bg-[repeating-linear-gradient(45deg,var(--ink-10)_0_4px,transparent_4px_8px)] pb-2"
            style={{ top: pctH(topBar), left: pct(x), width: pct(gutter) }}
          >
            {gutter}
          </div>
        ))}
      </div>
      <figcaption className="label-mono">Desktop shell · {canvas} — drawn to scale horizontally</figcaption>
    </figure>
  );
}

/** Two-column text block: small label + paragraph. */
export function Aside({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-rule pt-[var(--space-4)] md:grid-cols-[180px_1fr]">
      <p className="label-mono">{label}</p>
      <div className="text-muted">{children}</div>
    </div>
  );
}
