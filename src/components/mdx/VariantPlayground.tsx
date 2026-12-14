"use client";

import { useState } from "react";
import { inter } from "@/lib/fonts";

const TYPES = ["Primary", "Secondary", "Tertiary", "Disabled"] as const;
const SIZES = [
  { label: "Default · 44", h: 44 },
  { label: "Small · 34", h: 34 },
] as const;
const ICONS = ["None", "Left", "Right"] as const;

type Type = (typeof TYPES)[number];
type Icon = (typeof ICONS)[number];

/** BeeHub button colours (content only). */
const STYLE: Record<Type, { background: string; color: string; border: string }> = {
  Primary: { background: "#F57F17", color: "#FEFEFE", border: "#F57F17" },
  Secondary: { background: "#FEFEFE", color: "#F57F17", border: "#F57F17" },
  Tertiary: { background: "transparent", color: "#F57F17", border: "transparent" },
  Disabled: { background: "#F5F5F5", color: "#C4C4C4", border: "#F5F5F5" },
};

function Group<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="label-mono mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className="rounded-full border border-rule px-3 py-1.5 text-[0.9rem] transition-colors aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** "Try the variant properties": type × size × icon position, like a developer's props. */
export function VariantPlayground() {
  const [type, setType] = useState<Type>("Primary");
  const [size, setSize] = useState<(typeof SIZES)[number]["label"]>("Default · 44");
  const [icon, setIcon] = useState<Icon>("Right");
  const h = SIZES.find((s) => s.label === size)?.h ?? 44;
  const s = STYLE[type];
  const arrow = <span aria-hidden="true">→</span>;

  return (
    <div className="grid overflow-hidden rounded-card border border-rule md:grid-cols-[1fr_1.1fr]">
      <div className={`${inter.className} flex min-h-[240px] flex-col items-center justify-center gap-4 bg-[#fbfaf8] p-[var(--space-6)]`}>
        <span
          className="inline-flex items-center gap-2 rounded-lg border px-5 text-[12px] font-semibold transition-all duration-[var(--dur-fast)]"
          style={{ height: h, ...s, borderColor: s.border }}
        >
          {icon === "Left" ? arrow : null}
          Next
          {icon === "Right" ? arrow : null}
        </span>
        <code className="font-mono text-[11px] text-[#5B5654]" aria-live="polite">
          buttons = {type.toLowerCase()} · {h}px{icon !== "None" ? ` · icon ${icon.toLowerCase()}` : ""}
        </code>
      </div>
      <div className="flex flex-col gap-[var(--space-5)] p-[var(--space-6)]">
        <Group label="Type" options={TYPES} value={type} onChange={setType} />
        <Group label="Size" options={SIZES.map((x) => x.label)} value={size} onChange={setSize} />
        <Group label="Icon" options={ICONS} value={icon} onChange={setIcon} />
      </div>
    </div>
  );
}
