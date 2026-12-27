import { addDays, today } from "./dates";
import { FLOW } from "./types";
import type { Department, Employee, HistoryEvent, Priority, Status, Transaction, TransactionType } from "./types";

// Everything in this file is made up. Never put real names or civil IDs here.

export const EMPLOYEES: Employee[] = [
  { id: "e1", name: { ar: "نورة المثال", en: "Noura Sample" }, role: { ar: "منسق مالي أول", en: "Senior financial coordinator" } },
  { id: "e2", name: { ar: "سالم النموذج", en: "Salem Template" }, role: { ar: "منسق مالي", en: "Financial coordinator" } },
  { id: "e3", name: { ar: "ريم التجربة", en: "Reem Demo" }, role: { ar: "مدقق معاملات", en: "Transactions auditor" } },
  { id: "e4", name: { ar: "بدر العينة", en: "Bader Specimen" }, role: { ar: "منسق مالي", en: "Financial coordinator" } },
  { id: "e5", name: { ar: "دانة الافتراض", en: "Dana Placeholder" }, role: { ar: "مسؤول الصرف", en: "Payments officer" } },
];

type Row = [
  ar: string, en: string, type: TransactionType, department: Department, amount: number,
  receivedDaysAgo: number, dueInDays: number, status: Status, priority: Priority, employeeId: string,
];

const ROWS: Row[] = [
  ["فاتورة صيانة أجهزة التكييف", "Air conditioning maintenance invoice", "invoice", "maintenance", 1840.5, 21, -7, "review", "urgent", "e1"],
  ["شراء شاشات للمكاتب", "Office monitors purchase", "purchase", "it", 3260, 18, -4, "hold", "high", "e2"],
  ["تعويض مصاريف دورة تدريبية", "Training course reimbursement", "reimbursement", "training", 275.75, 15, -2, "approval", "normal", "e3"],
  ["سند صرف مواد تنظيف", "Cleaning supplies payment voucher", "voucher", "services", 412.25, 12, -1, "payment", "high", "e5"],
  ["تجديد عقد خدمات الطباعة", "Printing services contract renewal", "contract", "services", 5900, 9, 1, "approval", "high", "e1"],
  ["تحويل بند ميزانية التدريب", "Training budget line transfer", "transfer", "training", 7500, 6, 2, "review", "normal", "e4"],
  ["فاتورة قرطاسية المخازن", "Stores stationery invoice", "invoice", "stores", 186.4, 5, 3, "payment", "normal", "e5"],
  ["شراء رخص برامج مكتبية", "Office software licences purchase", "purchase", "it", 2140, 4, 8, "received", "normal", "e2"],
  ["فاتورة صيانة المصاعد", "Lift maintenance invoice", "invoice", "maintenance", 980, 3, 10, "review", "normal", "e1"],
  ["سند صرف ضيافة اجتماع", "Meeting hospitality voucher", "voucher", "hr", 96.5, 2, 6, "received", "normal", "e4"],
  ["تعويض مصاريف نقل", "Transport expenses reimbursement", "reimbursement", "hr", 64.25, 1, 12, "received", "normal", "e3"],
  ["عقد توريد أثاث مكتبي", "Office furniture supply contract", "contract", "stores", 11250, 1, 20, "received", "high", "e1"],
  ["فاتورة خدمات الإنترنت", "Internet services invoice", "invoice", "it", 640, 28, -10, "completed", "normal", "e5"],
  ["شراء معدات سلامة", "Safety equipment purchase", "purchase", "maintenance", 1325, 25, -6, "completed", "high", "e2"],
  ["تحويل بند ميزانية الخدمات", "Services budget line transfer", "transfer", "services", 4000, 19, -3, "completed", "normal", "e4"],
];

function buildHistory(status: Status, received: string, age: number, employeeId: string): HistoryEvent[] {
  const steps: Status[] =
    status === "hold" ? ["received", "review", "hold"] : FLOW.slice(0, FLOW.indexOf(status) + 1);
  return steps.map((step, i) => ({
    kind: "status",
    status: step,
    employeeId,
    date: addDays(received, Math.floor((age * i) / (steps.length + 1))),
  }));
}

/** Dates are relative to today, so the demo always has late and upcoming items. */
export function seedTransactions(): Transaction[] {
  const now = today();
  return ROWS.map(([ar, en, type, department, amount, age, due, status, priority, employeeId], i) => {
    const receivedDate = addDays(now, -age);
    return {
      id: `FC-${String(1001 + i)}`,
      title: { ar, en },
      notes: { ar: "", en: "" },
      type, department, amount, receivedDate, status, priority, employeeId,
      dueDate: addDays(now, due),
      history: buildHistory(status, receivedDate, age, employeeId),
    };
  });
}
