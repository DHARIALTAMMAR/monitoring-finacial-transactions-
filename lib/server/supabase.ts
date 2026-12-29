import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SESSION_COOKIE, supabaseConfig } from "@/lib/supabase-config";

export const BUCKET = "claim-documents";

export class SignedOut extends Error {}

/** Talks to Supabase as the person whose session cookie came with the request. */
export async function createSession() {
  const store = await cookies();
  const { url, key } = supabaseConfig();
  return createServerClient(url, key, {
    cookieOptions: SESSION_COOKIE,
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => list.forEach(({ name, value, options }) => store.set(name, value, options)),
    },
  });
}

/** The database for signed-in staff. Every read and change starts here. */
export async function database() {
  const session = await createSession();
  const { data } = await session.auth.getClaims();
  if (!data) throw new SignedOut("Not signed in");
  return session;
}

/** The data of an answer, or an exception when the database refused. */
export function unwrap<T>({ data, error }: { data: T; error: { message: string } | null }) {
  if (error) throw new Error(error.message);
  return data as NonNullable<T>;
}
