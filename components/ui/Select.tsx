import type { ComponentProps } from "react";

interface Props extends Omit<ComponentProps<"select">, "onChange"> {
  options: [value: string, label: string][];
  onChange: (value: string) => void;
}

export function Select({ options, onChange, ...props }: Props) {
  return (
    <select onChange={(e) => onChange(e.target.value)} {...props}>
      {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
    </select>
  );
}
