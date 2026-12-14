import type { Metadata } from "next";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { WorkIndex } from "@/components/work/WorkIndex";
import { getAllWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in enterprise, HR tech and manufacturing UX — design systems, CMS structuring and data-heavy interfaces.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const items = await getAllWork();
  const live = items.filter((i) => i.status === "live").length;

  return (
    <div className="page-x pt-[calc(var(--nav-h)+var(--space-8))] pb-[var(--space-10)]">
      <div className="label-mono mb-[var(--space-5)] flex justify-between">
        <span>./work</span>
        <span>
          Index (01 — {String(items.length).padStart(2, "0")}) · {live} case studies
        </span>
      </div>
      <SplitHeading className="mb-[var(--space-8)] text-display leading-[0.84] font-semibold tracking-[-0.055em]">Work</SplitHeading>
      <WorkIndex items={items} />
    </div>
  );
}
