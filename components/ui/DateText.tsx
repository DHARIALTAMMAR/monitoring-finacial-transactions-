"use client";

import { useHijri } from "@/lib/hijri";
import { useI18n } from "@/lib/i18n";

interface Props {
  iso: string;
  /** Keeps both dates on one line, for use inside a sentence. */
  inline?: boolean;
  /** Adds the weekday to the Gregorian date. */
  weekday?: boolean;
}

/** A date in the Hijri calendar, with the Gregorian one beside it. */
export function DateText({ iso, inline, weekday }: Props) {
  const { t, lang, formatDate, formatDay, formatHijri, formatHijriBackup } = useI18n();
  const { date, failed } = useHijri(iso);
  const hijri = date ? formatHijri(date.day, date.month[lang], date.year) : failed ? formatHijriBackup(iso) : "…";
  const gregorian = weekday ? formatDay(iso) : formatDate(iso);
  if (inline) return <>{hijri}{t.dateJoin}{gregorian}</>;
  return <span className="date"><span>{hijri}</span><small>{gregorian}</small></span>;
}
