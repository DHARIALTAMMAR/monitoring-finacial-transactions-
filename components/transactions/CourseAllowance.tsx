"use client";

import { budgetOf } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";
import { useCourses, useTransactions } from "@/lib/store";

interface Props {
  courseId: string;
  amount: number;
  /** The claim being edited, whose old amount should not count. */
  editing?: string;
}

/** What the chosen course still has for claims, and a warning when the amount is above it. */
export function CourseAllowance({ courseId, amount, editing }: Props) {
  const { t, formatMoney } = useI18n();
  const course = useCourses()?.find((c) => c.id === courseId);
  const claims = useTransactions();
  if (!course || !claims) return null;
  const { remaining, pending } = budgetOf([course], claims.filter((c) => c.id !== editing));
  const available = Math.round((remaining - pending) * 1000) / 1000;
  const over = amount > available;
  return (
    <p className={over ? "field-wide allowance allowance-over" : "field-wide allowance"} role="status">
      {over ? t.budget.over(formatMoney(available)) : t.budget.available(formatMoney(available))}
    </p>
  );
}
