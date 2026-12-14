import type { ComponentPropsWithoutRef } from "react";
import { AtomicSequence } from "@/components/mdx/AtomicSequence";
import { BeforeAfter } from "@/components/mdx/BeforeAfter";
import {
  Aside,
  CardGrid,
  CaseImage,
  Callout,
  Chips,
  ColorScale,
  Gallery,
  GridDiagram,
  LibraryIndex,
  MetaGrid,
  NumberedList,
  Principles,
  Section,
  StatStrip,
  StepList,
  SwatchGrid,
  TypeSpecimen,
} from "@/components/mdx/blocks";
import { ColorSwatch } from "@/components/mdx/ColorSwatch";
import { TokenDemo } from "@/components/mdx/TokenDemo";
import { VariantPlayground } from "@/components/mdx/VariantPlayground";

/** Every component available inside case-study MDX, plus prose element styles. */
export const mdxComponents = {
  Section,
  MetaGrid,
  StatStrip,
  Callout,
  CardGrid,
  StepList,
  Principles,
  NumberedList,
  Chips,
  LibraryIndex,
  CaseImage,
  ImageReveal: CaseImage,
  Gallery,
  SwatchGrid,
  ColorScale,
  ColorSwatch,
  TypeSpecimen,
  GridDiagram,
  Aside,
  BeforeAfter,
  AtomicSequence,
  VariantPlayground,
  TokenDemo,

  p: (props: ComponentPropsWithoutRef<"p">) => <p className="max-w-[64ch] leading-relaxed text-muted" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <h3 className="text-h3 font-semibold tracking-tight" {...props} />,
  h4: (props: ComponentPropsWithoutRef<"h4">) => <h4 className="font-semibold tracking-tight" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold text-fg" {...props} />,
  ul: (props: ComponentPropsWithoutRef<"ul">) => <ul className="flex max-w-[64ch] flex-col gap-2 text-muted" {...props} />,
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="relative pl-6 before:absolute before:left-0 before:text-fg before:content-['→']" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => <a className="draw-line text-fg" {...props} />,
};
