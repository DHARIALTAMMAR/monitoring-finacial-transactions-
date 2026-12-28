import { KUWAIT_ZONE } from "./prayer";
import type { Lang } from "./types";

const LOCALES: Record<Lang, string> = { ar: "ar-KW-u-nu-latn-ca-gregory", en: "en-GB" };

const HIJRI_LOCALES: Record<Lang, string> = {
  ar: "ar-KW-u-nu-latn-ca-islamic-umalqura", en: "en-GB-u-ca-islamic-umalqura",
};

const DAY_WORDS: Record<Lang, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  ar: { one: "يوم واحد", two: "يومين", few: "# أيام", many: "# يومًا", other: "# يوم" },
  en: { one: "1 day", other: "# days" },
};

export function makeFormatters(lang: Lang) {
  const date = new Intl.DateTimeFormat(LOCALES[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  // Kuwaiti dinar has three decimal places.
  const money = new Intl.NumberFormat("en", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  // Prayer times and today's date follow Kuwait's clock, wherever the browser is.
  const day = new Intl.DateTimeFormat(LOCALES[lang], { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: KUWAIT_ZONE });
  const hijri = new Intl.DateTimeFormat(HIJRI_LOCALES[lang], { day: "numeric", month: "long", year: "numeric", timeZone: KUWAIT_ZONE });
  const time = new Intl.DateTimeFormat(LOCALES[lang], { hour: "numeric", minute: "2-digit", hour12: true, timeZone: KUWAIT_ZONE });
  const [hourUnit, minuteUnit, and] = lang === "ar" ? ["س", "د", " و"] : ["h", "min", " "];
  const plural = new Intl.PluralRules(lang);
  return {
    formatDate: (iso: string) => date.format(new Date(iso)),
    formatDay: (ms: number) => day.format(ms),
    formatHijri: (ms: number) => hijri.format(ms),
    formatTime: (ms: number) => time.format(ms),
    formatWait: (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const rest = minutes % 60;
      return [hours && `${hours} ${hourUnit}`, rest && `${rest} ${minuteUnit}`].filter(Boolean).join(and);
    },
    formatMoney: (n: number) => `${money.format(n)} ${lang === "ar" ? "د.ك" : "KWD"}`,
    formatDays: (n: number) =>
      (DAY_WORDS[lang][plural.select(n)] ?? DAY_WORDS[lang].other).replace("#", String(n)),
  };
}
