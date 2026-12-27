import type { Lang } from "./types";

const LOCALES: Record<Lang, string> = { ar: "ar-KW-u-nu-latn-ca-gregory", en: "en-GB" };

const DAY_WORDS: Record<Lang, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  ar: { one: "يوم واحد", two: "يومين", few: "# أيام", many: "# يومًا", other: "# يوم" },
  en: { one: "1 day", other: "# days" },
};

export function makeFormatters(lang: Lang) {
  const date = new Intl.DateTimeFormat(LOCALES[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  // Kuwaiti dinar has three decimal places.
  const money = new Intl.NumberFormat("en", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const plural = new Intl.PluralRules(lang);
  return {
    formatDate: (iso: string) => date.format(new Date(iso)),
    formatMoney: (n: number) => `${money.format(n)} ${lang === "ar" ? "د.ك" : "KWD"}`,
    formatDays: (n: number) =>
      (DAY_WORDS[lang][plural.select(n)] ?? DAY_WORDS[lang].other).replace("#", String(n)),
  };
}
