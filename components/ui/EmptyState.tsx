interface Props {
  title: string;
  hint?: string;
  children?: React.ReactNode;
}

export function EmptyState({ title, hint, children }: Props) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {hint && <p>{hint}</p>}
      {children}
    </div>
  );
}
