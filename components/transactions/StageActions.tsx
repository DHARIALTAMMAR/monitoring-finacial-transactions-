"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { setStatus, useIsHead } from "@/lib/store";
import { NEXT_STATUS } from "@/lib/transactions";
import type { Status, Transaction } from "@/lib/types";

export function StageActions({ transaction, compact }: { transaction: Transaction; compact?: boolean }) {
  const { t } = useI18n();
  const { id, status } = transaction;
  const isHead = useIsHead();
  const [busy, setBusy] = useState(false);
  async function move(to: Status) {
    setBusy(true);
    await setStatus(id, to);
    setBusy(false);
  }
  const next = NEXT_STATUS[status];
  if (!next) {
    return compact || !isHead ? null : <Button disabled={busy} onClick={() => move("review")}>{t.action.reopen}</Button>;
  }
  return (
    <div className="actions">
      {next === "payment" && !isHead ? <span className="sub">{t.action.headApproves}</span> : (
        <Button variant={compact ? "secondary" : "primary"} disabled={busy} onClick={() => move(next)}>
          {next === "payment" ? t.action.approve : t.action.moveTo(t.status[next])}
        </Button>
      )}
      {!compact && status !== "hold" && (
        <Button disabled={busy} onClick={() => move("hold")}>{t.action.hold}</Button>
      )}
    </div>
  );
}
