"use client";

import { useI18n } from "@/lib/i18n";
import { useProblem } from "@/lib/store";

/** Hidden after a failed load, when the notice at the top explains it. */
export function Loading() {
  const { t } = useI18n();
  if (useProblem()) return null;
  return <p className="loading" role="status">{t.loading}…</p>;
}
