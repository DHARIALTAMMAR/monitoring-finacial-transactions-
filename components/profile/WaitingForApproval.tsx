"use client";

import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { refresh } from "@/lib/store";
import { AccountActions } from "./AccountActions";

export function WaitingForApproval() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t.accounts.waitingTitle} />
      <EmptyState title={t.accounts.waiting} hint={t.accounts.waitingHint}>
        <Button onClick={refresh}>{t.sync.retry}</Button>
      </EmptyState>
      <AccountActions />
    </>
  );
}
