import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, supabaseConfig } from "@/lib/supabase-config";

const SIGN_IN = "/sign-in";

/** Renews the session and sends anyone who is not signed in to the sign-in page. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { url, key } = supabaseConfig();
  const supabase = createServerClient(url, key, {
    cookieOptions: SESSION_COOKIE,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await supabase.auth.getClaims();

  const path = request.nextUrl.pathname;
  const atSignIn = path === SIGN_IN;
  if (Boolean(data) !== atSignIn) return response;

  const answer = !data && path.startsWith("/api/")
    ? NextResponse.json({ error: "Not signed in" }, { status: 401 })
    : NextResponse.redirect(new URL(data ? "/" : SIGN_IN, request.url), 303);
  response.cookies.getAll().forEach((cookie) => answer.cookies.set(cookie));
  return answer;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:svg|png|ico|webmanifest)$).*)"],
};
