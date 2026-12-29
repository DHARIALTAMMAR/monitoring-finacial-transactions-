"use client";

import { SignInForm } from "@/components/auth/SignInForm";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useI18n } from "@/lib/i18n";

export function SignInScreen() {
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
      <SignInForm />
    </main>
  );
}
