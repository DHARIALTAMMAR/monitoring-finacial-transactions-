"use client";

import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { refresh, useProblem } from "@/lib/store";

/** Says when the database could not be reached or a change was not saved. */
export function SyncNotice() {
  const { t } = useI18n();
  const problem = useProblem();
  if (!problem) return null;
  return (
    <div className="sync-notice" role="alert">
      <span>{t.sync[problem]}</span>
      <Button onClick={refresh}>{t.sync.retry}</Button>
    </div>
  );
}
