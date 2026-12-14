type SectionLabelProps = { index: string; children: string; className?: string };

/** Mono section label, e.g. `(02) Selected work`. */
export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p className={`label-mono ${className ?? ""}`}>
      <span aria-hidden="true">({index}) </span>
      {children}
    </p>
  );
}
