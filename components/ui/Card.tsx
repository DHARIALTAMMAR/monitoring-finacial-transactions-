import { useId } from "react";

interface Props {
  title: string;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function Card({ title, aside, className = "", children }: Props) {
  const id = useId();
  return (
    <section className={`card ${className}`.trim()} aria-labelledby={id}>
      <div className="card-head">
        <h2 id={id}>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
