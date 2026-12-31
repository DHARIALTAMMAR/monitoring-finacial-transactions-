"use client";

import { DateText } from "@/components/ui/DateText";
import { today } from "@/lib/dates";
import { useI18n } from "@/lib/i18n";

/** The official heading at the top of a printed report. It does not show on screen. */
export function ReportLetterhead() {
  const { t } = useI18n();
  return (
    <div className="print-only letterhead">
      <div>
        <strong>{t.administration}</strong>
        <p>{t.department}</p>
      </div>
      <div>
        <p>{t.report.date}: <DateText iso={today()} inline /></p>
        <p>{t.demoNote}</p>
      </div>
    </div>
  );
}
