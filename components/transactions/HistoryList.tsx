"use client";

import { DateText } from "@/components/ui/DateText";
import { useI18n } from "@/lib/i18n";
import type { HistoryEvent } from "@/lib/types";
import { EmployeeName } from "./EmployeeName";

export function HistoryList({ history }: { history: HistoryEvent[] }) {
  const { t } = useI18n();
  return (
    <ol className="history">
      {history.map((event, i) => (
        <li key={i}>
          <strong>
            {event.kind === "assign" ? <>{t.detail.assigned} <EmployeeName id={event.employeeId} /></> : t.status[event.status]}
          </strong>
          <span className="sub">
            <DateText iso={event.date} inline />
            {event.kind === "status" && <> · <EmployeeName id={event.employeeId} /></>}
          </span>
        </li>
      )).reverse()}
    </ol>
  );
}
