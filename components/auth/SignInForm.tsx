"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { signIn } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

export function SignInForm() {
  const { t } = useI18n();
  const [problem, action, busy] = useActionState(signIn, null);
  const [email, setEmail] = useState("");
  return (
    <form className="card sign-in-form" action={action}>
      <h1>{t.auth.title}</h1>
      <Field label={t.auth.email}>
        {(c) => <input {...c} name="email" type="email" dir="ltr" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      <Field label={t.auth.password}>
        {(c) => <input {...c} name="password" type="password" dir="ltr" autoComplete="current-password" required />}
      </Field>
      {problem && !busy && <p className="field-error" role="alert">{t.auth[problem]}</p>}
      <Button type="submit" variant="primary" disabled={busy}>{busy ? t.auth.busy : t.auth.signIn}</Button>
      <p className="sub">{t.auth.help}</p>
    </form>
  );
}
