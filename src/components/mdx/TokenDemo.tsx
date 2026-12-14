"use client";

import { useState } from "react";
import { inter } from "@/lib/fonts";

/** Real BeeHub palette values to try — all from the case study's colour docs. */
const OPTIONS = [
  { name: "Primary Color", hex: "#F57F17" },
  { name: "Dark orange", hex: "#DA6701" },
  { name: "Graph Blue", hex: "#4F9EED" },
  { name: "Success / Dark", hex: "#008000" },
] as const;

/** "Change it here and every instance below updates." — one token, many usages. */
export function TokenDemo() {
  const [hex, setHex] = useState<string>(OPTIONS[0].hex);

  return (
    <div className="grid overflow-hidden rounded-card border border-rule md:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col gap-4 p-[var(--space-6)]">
        <p className="label-mono">Token</p>
        <p className="text-h3 font-semibold tracking-tight">Primary Color</p>
        <fieldset>
          <legend className="sr-only">Try a value for the Primary Color token</legend>
          <div className="flex flex-wrap gap-2">
            {OPTIONS.map((o) => (
              <button
                key={o.hex}
                type="button"
                aria-pressed={hex === o.hex}
                onClick={() => setHex(o.hex)}
                className="flex items-center gap-2 rounded-full border border-rule px-3 py-1.5 font-mono text-[12px] aria-pressed:border-fg"
              >
                <span className="size-3 rounded-full" style={{ background: o.hex }} aria-hidden="true" />
                {o.hex}
                <span className="sr-only"> ({o.name})</span>
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-[0.9rem] text-muted">One value. Change it here and every instance updates.</p>
      </div>

      <ul className={`${inter.className} grid grid-cols-2 gap-3 bg-[#fbfaf8] p-[var(--space-6)] text-[12px] text-[#1F1E1E]`} aria-live="polite">
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Primary button fill</span>
          <span className="inline-flex h-11 w-fit items-center rounded-lg px-5 font-semibold text-white transition-colors" style={{ background: hex }}>
            Next →
          </span>
        </li>
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Active navigation item</span>
          <span className="w-fit rounded-md px-3 py-2 font-medium transition-colors" style={{ color: hex, background: `${hex}1a` }}>
            Overview
          </span>
        </li>
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Secondary outline + text</span>
          <span className="inline-flex h-11 w-fit items-center rounded-lg border px-5 font-semibold transition-colors" style={{ color: hex, borderColor: hex }}>
            Label
          </span>
        </li>
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Toggle — on</span>
          <span className="relative h-6 w-11 rounded-full transition-colors" style={{ background: hex }}>
            <span className="absolute top-0.5 right-0.5 size-5 rounded-full bg-white" />
          </span>
        </li>
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Stepper — completed</span>
          <span className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full text-white transition-colors" style={{ background: hex }}>
              01
            </span>
            <span className="h-px w-8" style={{ background: hex }} />
            <span className="flex size-6 items-center justify-center rounded-full border border-[#C9C5C4] text-[#7E7E7E]">02</span>
          </span>
        </li>
        <li className="flex flex-col gap-2">
          <span className="font-mono text-[10px] text-[#7E7E7E] uppercase">Selected tab</span>
          <span className="w-fit border-b-2 pb-1 font-semibold transition-colors" style={{ borderColor: hex, color: hex }}>
            Dashboard
          </span>
        </li>
      </ul>
    </div>
  );
}
