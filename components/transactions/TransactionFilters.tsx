"use client";

import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/employees";
import { STATUSES } from "@/lib/types";

export interface Filters {
  query: string;
  show: string;
  employee: string;
  sort: string;
}

interface Props {
  filters: Filters;
  onChange: (change: Partial<Filters>) => void;
}

export function TransactionFilters({ filters, onChange }: Props) {
  const { t, lang } = useI18n();
  return (
    <div className="filters" role="search">
      <Field label={t.list.search}>
        {(c) => <input {...c} type="search" dir="auto" placeholder={t.list.searchHint} value={filters.query} onChange={(e) => onChange({ query: e.target.value })} />}
      </Field>
      <Field label={t.field.status}>
        {(c) => (
          <Select {...c} value={filters.show} onChange={(show) => onChange({ show })} options={[
            ["", t.list.allStatuses], ["open", t.list.openOnly], ["overdue", t.list.overdueOnly], ["soon", t.list.soonOnly], ["missing", t.list.missingOnly],
            ...STATUSES.map((s): [string, string] => [s, t.status[s]]),
          ]} />
        )}
      </Field>
      <Field label={t.field.employee}>
        {(c) => (
          <Select {...c} value={filters.employee} onChange={(employee) => onChange({ employee })}
            options={[["", t.list.allEmployees], ...EMPLOYEES.map((e): [string, string] => [e.id, e.name[lang]])]} />
        )}
      </Field>
      <Field label={t.list.sort}>
        {(c) => (
          <Select {...c} value={filters.sort} onChange={(sort) => onChange({ sort })}
            options={[["due", t.list.sortDue], ["new", t.list.sortNew], ["amount", t.list.sortAmount]]} />
        )}
      </Field>
    </div>
  );
}
