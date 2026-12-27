"use client";

import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { daysLeft, isDueSoon, isOpen, isOverdue } from "@/lib/transactions";
import type { Transaction } from "@/lib/types";

export function DueBadge({ transaction }: { transaction: Transaction }) {
  const { t, formatDays } = useI18n();
  if (!isOpen(transaction)) return <span className="due"><Icon name="check" />{t.due.done}</span>;
  const days = daysLeft(transaction);
  if (isOverdue(transaction)) {
    return <span className="due due-late"><Icon name="alert" />{t.due.late(formatDays(-days))}</span>;
  }
  return (
    <span className={isDueSoon(transaction) ? "due due-soon" : "due"}>
      <Icon name="clock" />{days === 0 ? t.due.today : t.due.left(formatDays(days))}
    </span>
  );
}
