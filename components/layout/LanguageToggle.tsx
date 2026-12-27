"use client";

import { useSwitchLang } from "@/lib/i18n";

export function LanguageToggle() {
  const { next, pending, switchLang } = useSwitchLang();
  return (
    <button type="button" className="lang-toggle" lang={next} onClick={switchLang} disabled={pending}>
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
