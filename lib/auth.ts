"use server";

import { redirect } from "next/navigation";
import { createSession } from "./server/supabase";

export type SignInProblem = "bad" | "many" | "down";

export async function signIn(_last: SignInProblem | null, form: FormData): Promise<SignInProblem> {
  const session = await createSession();
  const { error } = await session.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });
  if (!error) redirect("/");
  if (error.status === 429) return "many";
  return error.status && error.status < 500 ? "bad" : "down";
}

export async function signOut() {
  const session = await createSession();
  await session.auth.signOut({ scope: "local" });
}
