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

// Course costs only: that is what this department handles.
const ROWS: Row[] = [
  ["رسوم دورة إعداد الميزانيات", "Budget preparation course fees", "invoice", "hr", 1840.5, 21, -7, "review", "urgent", "e1"],
  ["تكاليف دورة الأمن السيبراني", "Cybersecurity course costs", "purchase", "it", 3260, 18, -4, "hold", "high", "e2"],
  ["تعويض مصاريف دورة تدريبية", "Training course reimbursement", "reimbursement", "training", 275.75, 15, -2, "approval", "normal", "e3"],
  ["سند صرف مكافأة مدرب", "Trainer fee payment voucher", "voucher", "training", 412.25, 12, -1, "payment", "high", "e5"],
  ["عقد مركز تدريب للدورات", "Training centre contract for courses", "contract", "training", 5900, 9, 1, "approval", "high", "e1"],
  ["تحويل بند ميزانية التدريب", "Training budget line transfer", "transfer", "training", 7500, 6, 2, "review", "normal", "e4"],
  ["فاتورة طباعة مواد الدورات", "Course materials printing invoice", "invoice", "training", 186.4, 5, 3, "payment", "normal", "e5"],
  ["تسجيل موظفين في دورة تحليل البيانات", "Data analysis course enrolment", "purchase", "it", 2140, 4, 8, "received", "normal", "e2"],
  ["فاتورة قاعة دورة القيادة", "Leadership course venue invoice", "invoice", "hr", 980, 3, 10, "review", "normal", "e1"],
  ["سند صرف ضيافة دورة تدريبية", "Training course hospitality voucher", "voucher", "services", 96.5, 2, 6, "received", "normal", "e4"],
  ["تعويض مصاريف نقل لحضور دورة", "Course travel reimbursement", "reimbursement", "hr", 64.25, 1, 12, "received", "normal", "e3"],
  ["عقد دورة اللغة الإنجليزية", "English language course contract", "contract", "training", 11250, 1, 20, "received", "high", "e1"],
  ["رسوم دورة إدارة الوقت", "Time management course fees", "invoice", "hr", 640, 28, -10, "completed", "normal", "e5"],
  ["تسجيل موظفين في دورة خدمة العملاء", "Customer service course enrolment", "purchase", "services", 1325, 25, -6, "completed", "high", "e2"],
  ["تحويل ميزانية دورات الخدمات العامة", "General services course budget transfer", "transfer", "services", 4000, 19, -3, "completed", "normal", "e4"],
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
