interface Props {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, intro, children }: Props) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </header>
  );
}
