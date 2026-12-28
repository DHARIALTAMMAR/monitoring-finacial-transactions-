interface Props {
  items: [label: string, value: React.ReactNode][];
  children?: React.ReactNode;
}

/** Labelled values in two columns. */
export function Facts({ items, children }: Props) {
  return (
    <dl className="facts">
      {items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      {children}
    </dl>
  );
}
