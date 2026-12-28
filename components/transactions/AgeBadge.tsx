"use client";

import { useI18n } from "@/lib/i18n";
import { isPastDue } from "@/lib/transactions";

/** Old once the due date has passed, new until then. */
export function AgeBadge({ dueDate }: { dueDate: string }) {
  const { t } = useI18n();
  const old = isPastDue(dueDate);
  return <span className={old ? "badge age-old" : "badge age-new"}>{old ? t.age.old : t.age.new}</span>;
}
