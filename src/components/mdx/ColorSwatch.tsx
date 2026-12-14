"use client";

import { useToast } from "@/providers/ToastProvider";

type ColorSwatchProps = { hex: string; name: string; role?: string; usage?: string; compact?: boolean };

/** Perceived lightness → pick ink or paper text for the label sitting on the swatch. */
const isLight = (hex: string): boolean => {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
};

/** Click (or Enter/Space) to copy the hex; a toast confirms "Copied #F57F17". */
export function ColorSwatch({ hex, name, role, usage, compact = false }: ColorSwatchProps) {
  const { toast } = useToast();
  const value = hex.toUpperCase();

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      toast(`Copied ${value}`);
    } catch {
      toast(value);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${name} ${value}${role ? `, ${role}` : ""}. Copy hex`}
      className="group flex w-full flex-col overflow-hidden rounded-card border border-rule text-left transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:-translate-y-1"
    >
      <span
        className={`flex items-end justify-between p-3 font-mono text-[11px] tracking-wider uppercase ${compact ? "h-16" : "h-28"}`}
        style={{ background: hex, color: isLight(hex) ? "#1F1E1E" : "#FEFEFE" }}
      >
        <span>{value}</span>
        <span className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Copy</span>
      </span>
      <span className="flex flex-col gap-1 p-3">
        {role ? <span className="label-mono">{role}</span> : null}
        <span className="text-[0.95rem] font-medium">{name}</span>
        {usage ? <span className="text-[0.85rem] leading-snug text-muted">{usage}</span> : null}
      </span>
    </button>
  );
}
