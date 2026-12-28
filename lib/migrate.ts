import type { Transaction, TransactionType } from "./types";

export const OLD_KEYS = ["financial-coordination:transactions:v2", "financial-coordination:transactions:v1"];

// Titles of earlier demo transactions, which the current demo data replaces.
const OLD_DEMO = new Set([
  "فاتورة صيانة أجهزة التكييف", "شراء شاشات للمكاتب", "سند صرف مواد تنظيف", "تجديد عقد خدمات الطباعة",
  "فاتورة قرطاسية المخازن", "شراء رخص برامج مكتبية", "فاتورة صيانة المصاعد", "سند صرف ضيافة اجتماع",
  "تعويض مصاريف نقل", "عقد توريد أثاث مكتبي", "فاتورة خدمات الإنترنت", "شراء معدات سلامة", "تحويل بند ميزانية الخدمات",
  "رسوم دورة إعداد الميزانيات", "تكاليف دورة الأمن السيبراني", "تعويض مصاريف دورة تدريبية", "سند صرف مكافأة مدرب",
  "عقد مركز تدريب للدورات", "تحويل بند ميزانية التدريب", "فاتورة طباعة مواد الدورات", "تسجيل موظفين في دورة تحليل البيانات",
  "فاتورة قاعة دورة القيادة", "سند صرف ضيافة دورة تدريبية", "تعويض مصاريف نقل لحضور دورة", "عقد دورة اللغة الإنجليزية",
  "رسوم دورة إدارة الوقت", "تسجيل موظفين في دورة خدمة العملاء", "تحويل ميزانية دورات الخدمات العامة",
]);

/** The team went from five people to four; the fifth one's claims moved to a colleague. */
export function reassign(t: Transaction): Transaction {
  const current = (id: string) => (id === "e5" ? "e4" : id);
  return {
    ...t,
    employeeId: current(t.employeeId),
    history: t.history.map((event) => ({ ...event, employeeId: current(event.employeeId) })),
  };
}

const NEW_TYPE: Record<string, TransactionType> = { invoice: "fees", purchase: "fees", contract: "fees", reimbursement: "travel" };

/** What the user entered themselves in an earlier version, in today's shape. */
export function savedByEarlierVersions(): Transaction[] {
  for (const key of OLD_KEYS) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (!Array.isArray(saved)) continue;
      return (saved as Transaction[])
        .filter((t) => !OLD_DEMO.has(t.title.ar))
        .map((t) => ({ ...t, type: NEW_TYPE[t.type] ?? "other", courseId: "", attachments: [] }));
    } catch {
      // Unreadable: try the version before it.
    }
  }
  return [];
}
