interface Column {
  label: string;
  number?: boolean;
}

interface Props {
  label: string;
  columns: Column[];
  rows: { key: string; cells: React.ReactNode[] }[];
  total: React.ReactNode[];
}

/** A plain table with a totals row. It scrolls sideways on narrow screens and prints in full. */
export function ReportTable({ label, columns, rows, total }: Props) {
  const cls = (i: number) => (columns[i].number ? "num nowrap" : undefined);
  return (
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table className="table report-table">
        <thead><tr>{columns.map((c, i) => <th key={c.label} scope="col" className={cls(i)}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map(({ key, cells }) => <tr key={key}>{cells.map((cell, i) => <td key={columns[i].label} className={cls(i)}>{cell}</td>)}</tr>)}
          {/* In the body, not a footer, so printing does not repeat it on every page. */}
          <tr className="total">{total.map((cell, i) => <td key={columns[i].label} className={cls(i)}>{cell}</td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}
