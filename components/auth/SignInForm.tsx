"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { signIn } from "@/lib/auth";
import { SIGN_UP } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";
import { AuthMessage } from "./AuthMessage";

export function SignInForm() {
  const { t } = useI18n();
  const [answer, action, busy] = useActionState(signIn, null);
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
      {!busy && <AuthMessage answer={answer} />}
      <Button type="submit" variant="primary" disabled={busy}>{busy ? t.auth.busy : t.auth.signIn}</Button>
      <p>{t.auth.noAccount} <Link href={SIGN_UP}>{t.auth.newTitle}</Link></p>
    </form>
  );
}
