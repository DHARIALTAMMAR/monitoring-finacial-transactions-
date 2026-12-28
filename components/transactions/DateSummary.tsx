"use client";

import { addDays, daysBetween, today } from "@/lib/dates";
import { useI18n } from "@/lib/i18n";
import { AgeBadge } from "./AgeBadge";

interface Props {
  receivedDate: string;
  dueDate: string;
}

/** Tells the user, as they enter the dates, whether the transaction is old or new. */
export function DateSummary({ receivedDate, dueDate }: Props) {
  const { t, formatDate, formatDays } = useI18n();
  const now = today();
  // Half-typed years such as 0002 are valid dates too, so wait for a sensible one.
  const ready = receivedDate > addDays(now, -36_500) && receivedDate <= now && dueDate >= receivedDate;
  const age = ready ? daysBetween(receivedDate, now) : 0;
  const left = ready ? daysBetween(now, dueDate) : 0;
  return (
    <div className="date-summary field-wide" role="status">
      {ready && (
        <>
          <AgeBadge dueDate={dueDate} />
          <span>{t.alerts.received} {formatDate(receivedDate)} ({age === 0 ? t.age.today : t.age.ago(formatDays(age))})</span>
          <span>{t.alerts.due} {formatDate(dueDate)} ({left < 0 ? t.due.late(formatDays(-left)) : left === 0 ? t.due.today : t.due.left(formatDays(left))})</span>
        </>
      )}
    </div>
  );
}
