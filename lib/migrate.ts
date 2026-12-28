import { seedTransactions } from "./seed";
import type { Transaction } from "./types";

// Demo transactions from the first version that had nothing to do with courses.
const RETIRED = new Set([
  "فاتورة صيانة أجهزة التكييف",
  "شراء شاشات للمكاتب",
  "سند صرف مواد تنظيف",
  "تجديد عقد خدمات الطباعة",
  "فاتورة قرطاسية المخازن",
  "شراء رخص برامج مكتبية",
  "فاتورة صيانة المصاعد",
  "سند صرف ضيافة اجتماع",
  "تعويض مصاريف نقل",
  "عقد توريد أثاث مكتبي",
  "فاتورة خدمات الإنترنت",
  "شراء معدات سلامة",
  "تحويل بند ميزانية الخدمات",
]);

/** Swaps the old demo transactions for course costs and keeps everything the user entered. */
export function keepCoursesOnly(saved: Transaction[]): Transaction[] {
  const kept = saved.filter((t) => !RETIRED.has(t.title.ar));
  const taken = new Set(kept.map((t) => t.id));
  return [...kept, ...seedTransactions().filter((t) => !taken.has(t.id))];
}
