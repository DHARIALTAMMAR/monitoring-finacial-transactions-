"use client";

import { useI18n } from "@/lib/i18n";
import { useProviders } from "@/lib/store";

export function ProviderName({ id }: { id: string }) {
  const { lang } = useI18n();
  return <>{useProviders()?.find((p) => p.id === id)?.name[lang] ?? "—"}</>;
}
