"use server";

import { redirect } from "next/navigation";
import { MIN_PASSWORD } from "./auth-pages";
import { toProfile, type ProfileValues } from "./profile";
import { createSession, database, unwrap } from "./server/supabase";
import type { ProfileInput } from "./types";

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

const profileRow = (id: string, p: ProfileInput) => ({
  id, name: p.name, department: p.department, birth_date: p.birthDate, phone: p.phone,
});

/** Makes an account and its profile. Answers `null` when the person is in. */
export async function signUp(account: { email: string; password: string }, details: ProfileValues): Promise<AuthAnswer | null> {
  const profile = toProfile(details);
  if (!profile) return "down";
  if (account.password.length < MIN_PASSWORD) return "short";
  const session = await createSession();
  const { data, error } = await session.auth.signUp({ email: account.email.trim(), password: account.password });
  if (error) return answerFor(error);
  // Without a session, Supabase is waiting for the person to confirm their email.
  if (!data.session || !data.user) return "sent";
  const saved = await session.from("profiles").insert(profileRow(data.user.id, profile));
  // The account exists by now, so the app asks for the details again instead.
  if (saved.error) console.error("Profile not saved:", saved.error.message);
  return null;
}

/** Adds the details an account is still missing. */
export async function saveProfile(details: ProfileValues) {
  const profile = toProfile(details);
  if (!profile) throw new Error("Details refused");
  const db = await database();
  const id = unwrap(await db.auth.getClaims()).claims.sub;
  const { error } = await db.from("profiles").insert(profileRow(id, profile));
  if (error) throw new Error(error.message);
  return id;
}

/** Deletes the account and its profile for good. Claims and courses stay. */
export async function deleteAccount() {
  const db = await database();
  const { error } = await db.rpc("delete_account");
  if (error) throw new Error(error.message);
  await db.auth.signOut({ scope: "local" });
}

export async function signOut() {
  const session = await createSession();
  await session.auth.signOut({ scope: "local" });
}
