interface Props {
  title: string;
  intro?: string;
  /** For a section inside a page. */
  small?: boolean;
  children?: React.ReactNode;
}

export function PageHeader({ title, intro, small, children }: Props) {
  return (
    <header className="page-header">
      <div>
        {small ? <h2>{title}</h2> : <h1>{title}</h1>}
        {intro && <p>{intro}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </header>
  );
}
