"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <EmptyState title={t.notFound.title}>
      <ButtonLink href="/">{t.notFound.home}</ButtonLink>
    </EmptyState>
  );
}
