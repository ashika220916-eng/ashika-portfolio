/**
 * Letters roll vertically to a duplicate on hover of the nearest `.roll-host` (CSS only — see globals.css).
 * Screen readers get the plain text once.
 */
export function RollingText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="roll-inner">
        {Array.from(text).map((char, i) => (
          <span key={i} className="roll-char" style={{ ["--i" as string]: i }}>
            <span>{char === " " ? " " : char}</span>
            <span>{char === " " ? " " : char}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
