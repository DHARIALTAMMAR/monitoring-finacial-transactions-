"use client";

import { SignInForm } from "@/components/auth/SignInForm";
import { SignUpForm } from "@/components/auth/SignUpForm";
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
      {isNew ? <SignUpForm /> : <SignInForm />}
    </main>
  );
}
