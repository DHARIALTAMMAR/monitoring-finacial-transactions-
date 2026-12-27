"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, useTransition } from "react";
import { dictionaries, LANG_COOKIE } from "./dictionary";
import { makeFormatters } from "./format";
import type { Lang } from "./types";

const LangContext = createContext<Lang>("ar");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

export function useI18n() {
  const lang = useContext(LangContext);
  return useMemo(() => ({ lang, t: dictionaries[lang], ...makeFormatters(lang) }), [lang]);
}

/** Saves the choice in a cookie so the server sends the right language and direction. */
export function useSwitchLang() {
  const lang = useContext(LangContext);
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next: Lang = lang === "ar" ? "en" : "ar";
  const switchLang = () => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };
  return { next, pending, switchLang };
}
