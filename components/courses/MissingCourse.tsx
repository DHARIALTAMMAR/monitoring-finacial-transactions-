"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useI18n } from "@/lib/i18n";

export function MissingCourse() {
  const { t } = useI18n();
  return (
    <EmptyState title={t.course.missing} hint={t.detail.missingHint}>
      <ButtonLink href="/courses">{t.course.back}</ButtonLink>
    </EmptyState>
  );
}
