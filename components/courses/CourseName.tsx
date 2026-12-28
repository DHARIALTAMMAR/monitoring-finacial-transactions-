"use client";

import { useI18n } from "@/lib/i18n";
import { useCourses } from "@/lib/store";

export function CourseName({ id }: { id: string }) {
  const { lang } = useI18n();
  return <>{useCourses()?.find((c) => c.id === id)?.title[lang] ?? "—"}</>;
}
