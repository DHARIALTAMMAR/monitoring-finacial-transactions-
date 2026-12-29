"use server";

import { redirect } from "next/navigation";
import { MIN_PASSWORD } from "./auth-pages";
import { createSession } from "./server/supabase";

/** What to tell the person. "sent" is good news: a confirmation email is on its way. */
export type AuthAnswer = "bad" | "many" | "down" | "short" | "taken" | "invalid" | "closed" | "unconfirmed" | "sent";

const ANSWERS: Record<string, AuthAnswer> = {
  invalid_credentials: "bad",
  email_not_confirmed: "unconfirmed",
  weak_password: "short",
  user_already_exists: "taken",
  email_exists: "taken",
  email_address_invalid: "invalid",
  validation_failed: "invalid",
  email_address_not_authorized: "closed",
  signup_disabled: "closed",
  email_provider_disabled: "closed",
};

const answerFor = (error: { code?: string; status?: number }): AuthAnswer =>
  error.status === 429 ? "many" : ANSWERS[error.code ?? ""] ?? "down";

const read = (form: FormData) => ({
  email: String(form.get("email") ?? "").trim(),
  password: String(form.get("password") ?? ""),
});

export async function signIn(_last: AuthAnswer | null, form: FormData): Promise<AuthAnswer> {
  const session = await createSession();
  const { error } = await session.auth.signInWithPassword(read(form));
  if (error) return answerFor(error);
  redirect("/");
}

export async function signUp(_last: AuthAnswer | null, form: FormData): Promise<AuthAnswer> {
  const account = read(form);
  if (account.password.length < MIN_PASSWORD) return "short";
  const session = await createSession();
  const { data, error } = await session.auth.signUp(account);
  if (error) return answerFor(error);
  // Without a session, Supabase is waiting for the person to confirm their email.
  if (!data.session) return "sent";
  redirect("/");
}

export async function signOut() {
  const session = await createSession();
  await session.auth.signOut({ scope: "local" });
}
