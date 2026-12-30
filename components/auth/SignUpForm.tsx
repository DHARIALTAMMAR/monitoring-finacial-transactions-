"use client";

import Link from "next/link";
import { useState } from "react";
import { ProfileFields, useProfileErrors } from "@/components/profile/ProfileFields";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { signUp, type AuthAnswer } from "@/lib/auth";
import { MIN_PASSWORD, SIGN_IN } from "@/lib/auth-pages";
import { useForm } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { EMPTY_PROFILE, type ProfileValues } from "@/lib/profile";
import { AuthMessage } from "./AuthMessage";

type Values = ProfileValues & { email: string; password: string };

export function SignUpForm() {
  const { t } = useI18n();
  const profileErrors = useProfileErrors();
  const [answer, setAnswer] = useState<AuthAnswer | null>(null);
  const { values, errors, busy, set, onSubmit } = useForm<Values>(() => ({ ...EMPTY_PROFILE, email: "", password: "" }), (v) => ({
    ...profileErrors(v),
    ...(!/^\S+@\S+\.\S+$/.test(v.email.trim()) && { email: v.email.trim() ? t.auth.answer.invalid : t.form.required }),
    ...(v.password.length < MIN_PASSWORD && { password: v.password ? t.auth.answer.short : t.form.required }),
  }));

  async function save() {
    setAnswer(null);
    const { email, password, ...details } = values;
    const problem = await signUp({ email, password }, details).catch((): AuthAnswer => "down");
    // A full page load starts the app with the new session.
    if (problem) setAnswer(problem);
    else window.location.replace("/");
  }

  return (
    <form className="card sign-in-form" onSubmit={onSubmit(save)} noValidate>
      <h1>{t.auth.newTitle}</h1>
      <p className="sub">{t.profile.madeUp}</p>
      <ProfileFields values={values} errors={errors} set={set} />
      <Field label={t.auth.email} error={errors.email}>
        {(c) => <input {...c} type="email" dir="ltr" autoComplete="username" value={values.email} onChange={(e) => set("email")(e.target.value)} />}
      </Field>
      <Field label={t.auth.password} hint={t.auth.passwordHint} error={errors.password}>
        {(c) => <input {...c} type="password" dir="ltr" autoComplete="new-password" value={values.password} onChange={(e) => set("password")(e.target.value)} />}
      </Field>
      <AuthMessage answer={answer} />
      <Button type="submit" variant="primary" disabled={busy}>{busy ? t.auth.busy : t.auth.signUp}</Button>
      <p>{t.auth.haveAccount} <Link href={SIGN_IN}>{t.auth.title}</Link></p>
    </form>
  );
}
