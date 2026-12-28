"use client";

import { Card } from "@/components/ui/Card";
import { useNow } from "@/lib/clock";
import { useI18n } from "@/lib/i18n";
import { nextPrayer, PRAYERS, prayerTimes } from "@/lib/prayer";

/** Today's date in both calendars and the prayer times for Kuwait City. */
export function PrayerTimes() {
  const { t, formatDay, formatHijri, formatTime, formatWait } = useI18n();
  const now = useNow();
  const times = prayerTimes(now);
  const next = nextPrayer(now);
  return (
    <Card title={t.prayer.title} aside={
      <p className="prayer-next">{t.prayer.next(t.prayer.names[next.prayer], formatWait(Math.ceil((next.at - now) / 60_000)))}</p>
    }>
      <p className="prayer-date"><strong>{formatDay(now)}</strong><span>{formatHijri(now)}</span></p>
      <dl className="prayers">
        {PRAYERS.map((prayer) => (
          <div key={prayer} className={prayer === next.prayer ? "is-next" : undefined}>
            <dt>{t.prayer.names[prayer]}</dt>
            <dd>{formatTime(times[prayer])}</dd>
          </div>
        ))}
      </dl>
      <p className="sub">{t.prayer.note}</p>
    </Card>
  );
}
