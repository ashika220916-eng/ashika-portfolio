import { SectionLabel } from "@/components/home/SectionLabel";
import { Marquee } from "@/components/ui/Marquee";
import { toolkit, type Tool } from "@/lib/site";

function ToolChip({ tool, id }: { tool: Tool; id: string }) {
  return (
    <span className="group/tool relative px-[var(--space-3)] py-[var(--space-5)]">
      <button
        type="button"
        aria-describedby={id}
        className="rounded-full border border-rule px-[clamp(1rem,2vw,1.75rem)] py-[clamp(0.6rem,1.2vw,1rem)] text-[clamp(1.5rem,3.2vw,3rem)] leading-none font-medium tracking-[-0.03em] whitespace-nowrap transition-colors duration-[var(--dur-fast)] hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg"
      >
        {tool.name}
      </button>
      <span
        id={id}
        role="tooltip"
        className="label-mono inverse pointer-events-none absolute -top-3 left-1/2 z-10 -translate-x-1/2 scale-90 rounded-full px-3 py-1.5 whitespace-nowrap !text-on-inverse opacity-0 transition duration-[var(--dur-fast)] ease-[var(--ease-out)] group-focus-within/tool:scale-100 group-focus-within/tool:opacity-100 group-hover/tool:scale-100 group-hover/tool:opacity-100"
      >
        {tool.use}
      </span>
    </span>
  );
}

/** Two rows in opposite directions; hovering/focusing a row pauses it and shows what each tool is for. */
export function Toolkit({ index = "06" }: { index?: string }) {
  const half = Math.ceil(toolkit.length / 2);
  const rows = [toolkit.slice(0, half), toolkit.slice(half)];

  return (
    <section
      data-section={`(${index}) Toolkit`}
      aria-labelledby="toolkit-title"
      className="relative z-10 bg-bg py-[var(--space-9)]"
    >
      <div className="page-x grid-12 mb-[var(--space-6)] items-end">
        <SectionLabel index={index} className="col-span-12 md:col-span-2">
          Toolkit
        </SectionLabel>
        <h2 id="toolkit-title" className="col-span-12 text-h1 leading-none font-semibold tracking-[-0.04em] md:col-span-10">
          Tools I reach for
        </h2>
      </div>
      <div className="flex flex-col">
        {rows.map((row, r) => (
          <Marquee
            key={r}
            direction={r === 0 ? 1 : -1}
            pauseOnHover
            className="pt-6"
            duplicate={row.map((tool) => (
              <ToolChip key={tool.name} tool={tool} id={`tool-${r}-${tool.name.replace(/\W/g, "")}-copy`} />
            ))}
          >
            {row.map((tool) => (
              <ToolChip key={tool.name} tool={tool} id={`tool-${r}-${tool.name.replace(/\W/g, "")}`} />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
