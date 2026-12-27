"use client";

import { useI18n } from "@/lib/i18n";
import type { Status } from "@/lib/types";

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useI18n();
  return <span className={`badge status-${status}`}>{t.status[status]}</span>;
}
