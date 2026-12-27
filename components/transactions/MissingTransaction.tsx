"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useI18n } from "@/lib/i18n";

export function MissingTransaction() {
  const { t } = useI18n();
  return (
    <EmptyState title={t.detail.missing} hint={t.detail.missingHint}>
      <ButtonLink href="/transactions">{t.detail.back}</ButtonLink>
    </EmptyState>
  );
}
