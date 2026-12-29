"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { signIn, signUp } from "@/lib/auth";
import { MIN_PASSWORD, SIGN_IN, SIGN_UP } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";

/** Signs a person in, or makes them an account. */
export function AuthForm({ isNew = false }: { isNew?: boolean }) {
  const { t } = useI18n();
  const [answer, action, busy] = useActionState(isNew ? signUp : signIn, null);
  const [email, setEmail] = useState("");
  return (
    <form className="card sign-in-form" action={action}>
      <h1>{isNew ? t.auth.newTitle : t.auth.title}</h1>
      <Field label={t.auth.email}>
        {(c) => <input {...c} name="email" type="email" dir="ltr" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      <Field label={t.auth.password} hint={isNew ? t.auth.passwordHint : undefined}>
        {(c) => <input {...c} name="password" type="password" dir="ltr" required
          minLength={isNew ? MIN_PASSWORD : undefined} autoComplete={isNew ? "new-password" : "current-password"} />}
      </Field>
      {answer && !busy && (
        <p className={answer === "sent" ? "auth-sent" : "field-error"} role="alert">{t.auth.answer[answer]}</p>
      )}
      <Button type="submit" variant="primary" disabled={busy}>
        {busy ? t.auth.busy : isNew ? t.auth.signUp : t.auth.signIn}
      </Button>
      <p>{isNew ? t.auth.haveAccount : t.auth.noAccount} <Link href={isNew ? SIGN_IN : SIGN_UP}>{isNew ? t.auth.title : t.auth.newTitle}</Link></p>
    </form>
  );
}
