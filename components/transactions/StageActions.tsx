"use client";

import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { setStatus } from "@/lib/store";
import { NEXT_STATUS } from "@/lib/transactions";
import type { Transaction } from "@/lib/types";

export function StageActions({ transaction, compact }: { transaction: Transaction; compact?: boolean }) {
  const { t } = useI18n();
  const { id, status } = transaction;
  const next = NEXT_STATUS[status];
  if (!next) {
    return compact ? null : <Button onClick={() => setStatus(id, "review")}>{t.action.reopen}</Button>;
  }
  return (
    <div className="actions">
      <Button variant={compact ? "secondary" : "primary"} onClick={() => setStatus(id, next)}>
        {t.action.moveTo(t.status[next])}
      </Button>
      {!compact && status !== "hold" && (
        <Button onClick={() => setStatus(id, "hold")}>{t.action.hold}</Button>
      )}
    </div>
  );
}
