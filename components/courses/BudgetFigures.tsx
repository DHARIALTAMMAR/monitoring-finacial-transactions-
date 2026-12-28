"use client";

import type { Budget } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";

/** A bar of the approved amount, with each part written out below it. */
export function BudgetFigures({ budget, showApproved = true }: { budget: Budget; showApproved?: boolean }) {
  const { t, formatMoney } = useI18n();
  const { approved, spent, pending, remaining } = budget;
  const scale = Math.max(approved, spent + pending) || 1;
  const exceeded = spent + pending > approved;
  const figures = [
    ...(showApproved ? [["approved", t.budget.approved, approved] as const] : []),
    ["spent", t.budget.spent, spent] as const,
    ["pending", t.budget.pending, pending] as const,
    ["remaining", t.budget.remaining, remaining] as const,
  ];
  return (
    <div className="budget">
      <span className="budget-bar" aria-hidden="true">
        <i className="budget-spent" style={{ width: `${(spent / scale) * 100}%` }} />
        <i className="budget-pending" style={{ width: `${(pending / scale) * 100}%` }} />
      </span>
      <dl className="budget-figures">
        {figures.map(([key, label, value]) => (
          <div key={key} className={value < 0 ? "is-late" : undefined}>
            <dt><i className={`budget-${key}`} aria-hidden="true" />{label}</dt>
            <dd>{formatMoney(value)}</dd>
          </div>
        ))}
      </dl>
      {exceeded && <p className="field-error">{t.budget.exceeded}</p>}
    </div>
  );
}
