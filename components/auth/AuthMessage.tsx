"use client";

import type { AuthAnswer } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

/** What came of the last try to sign in or up. */
export function AuthMessage({ answer }: { answer: AuthAnswer | null }) {
  const { t } = useI18n();
  if (!answer) return null;
  return <p className={answer === "sent" ? "auth-sent" : "field-error"} role="alert">{t.auth.answer[answer]}</p>;
}
