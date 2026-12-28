"use client";

import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { missingDocuments } from "@/lib/transactions";
import type { Transaction } from "@/lib/types";

/** Names the documents a claim still lacks; nothing when it has them all. */
export function MissingDocuments({ transaction }: { transaction: Transaction }) {
  const { t, lang } = useI18n();
  const missing = missingDocuments(transaction);
  if (!missing.length) return null;
  return (
    <span className="missing-docs">
      <Icon name="file" />{t.docs.missing}: {missing.map((kind) => t.docs.kind[kind]).join(lang === "ar" ? "، " : ", ")}
    </span>
  );
}
