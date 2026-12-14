import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/lib/site";

export function Numbers() {
  return (
    <section aria-label="In numbers" className="page-x relative z-10 bg-bg py-[var(--space-9)]">
      <ul className="grid grid-cols-1 border-t border-rule sm:grid-cols-3">
        {stats.map((stat, i) => (
          <li
            key={stat.label}
            className="flex flex-col gap-[var(--space-4)] border-b border-rule py-[var(--space-6)] sm:border-b-0 sm:border-l sm:px-[var(--space-5)] sm:first:border-l-0 sm:first:pl-0"
          >
            <span className="label-mono">[{String(i + 1).padStart(2, "0")}]</span>
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              className="text-[clamp(4rem,9vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.05em]"
            />
            <span className="label-mono max-w-[24ch]">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
