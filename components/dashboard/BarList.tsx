import Link from "next/link";

export interface Bar {
  key: string;
  label: string;
  href?: string;
  value: number;
  /** Shown in place of the bare number, for amounts of money. */
  text?: string;
  /** Part of `value` drawn in the overdue colour. */
  late?: number;
  note?: string;
}

/** Horizontal bars on one shared scale, each with its value written beside it. */
export function BarList({ bars }: { bars: Bar[] }) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  const width = (n: number) => ({ width: `${(n / max) * 100}%` });
  return (
    <ul className="bars">
      {bars.map(({ key, label, href, value, text, late = 0, note }) => {
        const content = (
          <>
            <span className="bar-label">{label}</span>
            <span className="bar-value">{text ?? value}{note && <small> · {note}</small>}</span>
            <span className="bar-track" aria-hidden="true">
              {value > late && <i style={width(value - late)} />}
              {late > 0 && <i className="bar-late" style={width(late)} />}
            </span>
          </>
        );
        return <li key={key}>{href ? <Link href={href} className="bar">{content}</Link> : <div className="bar">{content}</div>}</li>;
      })}
    </ul>
  );
}
