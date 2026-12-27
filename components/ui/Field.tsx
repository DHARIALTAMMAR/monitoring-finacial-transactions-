import { useId } from "react";

interface ControlProps {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
}

interface Props {
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: (control: ControlProps) => React.ReactNode;
}

/** Label, control and error message, wired together for screen readers. */
export function Field({ label, hint, error, wide, children }: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <label htmlFor={id}>{label}{hint && <small> ({hint})</small>}</label>
      {children(error ? { id, "aria-invalid": true, "aria-describedby": errorId } : { id })}
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  );
}
