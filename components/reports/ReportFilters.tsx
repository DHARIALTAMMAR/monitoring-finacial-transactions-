"use client";

import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { DateHint } from "@/components/ui/DateHint";
import { useI18n } from "@/lib/i18n";
import type { Provider } from "@/lib/types";

export interface ReportRange {
  provider: string;
  from: string;
  to: string;
}

interface Props {
  range: ReportRange;
  providers: Provider[];
  onChange: (change: Partial<ReportRange>) => void;
}

export function ReportFilters({ range, providers, onChange }: Props) {
  const { t, lang } = useI18n();
  return (
    <div className="filters filters-three">
      <Field label={t.field.provider}>
        {(c) => (
          <Select {...c} value={range.provider} onChange={(provider) => onChange({ provider })}
            options={[["", t.course.allProviders], ...providers.map((p): [string, string] => [p.id, p.name[lang]])]} />
        )}
      </Field>
      <Field label={t.report.from} after={<DateHint iso={range.from} />}>
        {(c) => <input {...c} type="date" value={range.from} onChange={(e) => onChange({ from: e.target.value })} />}
      </Field>
      <Field label={t.report.to} after={<DateHint iso={range.to} />}>
        {(c) => <input {...c} type="date" value={range.to} onChange={(e) => onChange({ to: e.target.value })} />}
      </Field>
    </div>
  );
}
