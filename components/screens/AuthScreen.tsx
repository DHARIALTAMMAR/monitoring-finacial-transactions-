"use client";

import { AuthForm } from "@/components/auth/AuthForm";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useI18n } from "@/lib/i18n";

export function AuthScreen({ isNew }: { isNew?: boolean }) {
  const { t } = useI18n();
  return (
    <main className="sign-in">
      <div className="sign-in-head">
        <div className="brand">
          <strong>{t.appName}</strong>
          <span>{t.administration}</span>
          <span>{t.department}</span>
        </div>
        <LanguageToggle />
      </div>
      <AuthForm isNew={isNew} />
    </main>
  );
}
