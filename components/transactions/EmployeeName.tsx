"use client";

import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/employees";

export function EmployeeName({ id }: { id: string }) {
  const { lang } = useI18n();
  return <>{EMPLOYEES.find((e) => e.id === id)?.name[lang] ?? "—"}</>;
}
