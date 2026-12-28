import { addDays, today } from "./dates";
import { DOCUMENTS, FLOW } from "./types";
import type { Course, Department, DocumentKind, Employee, HistoryEvent, Priority, Provider, Status, Transaction, TransactionType } from "./types";

// Everything in this file is made up. Never put real names or civil IDs here.

export const EMPLOYEES: Employee[] = [
  { id: "e1", name: { ar: "نورة المثال", en: "Noura Sample" }, role: { ar: "منسق مالي أول", en: "Senior financial coordinator" } },
  { id: "e2", name: { ar: "سالم النموذج", en: "Salem Template" }, role: { ar: "منسق مالي", en: "Financial coordinator" } },
  { id: "e3", name: { ar: "ريم التجربة", en: "Reem Demo" }, role: { ar: "مدقق معاملات", en: "Transactions auditor" } },
  { id: "e4", name: { ar: "بدر العينة", en: "Bader Specimen" }, role: { ar: "منسق مالي", en: "Financial coordinator" } },
  { id: "e5", name: { ar: "دانة الافتراض", en: "Dana Placeholder" }, role: { ar: "مسؤول الصرف", en: "Payments officer" } },
];

export const seedProviders = (): Provider[] => [
  { id: "TP-1", name: { ar: "معهد النموذج للتدريب", en: "Sample Training Institute" } },
  { id: "TP-2", name: { ar: "مركز المثال للتقنية", en: "Example Technology Centre" } },
  { id: "TP-3", name: { ar: "أكاديمية التجربة", en: "Demo Academy" } },
  { id: "TP-4", name: { ar: "مركز العينة للغات", en: "Specimen Language Centre" } },
];

type CourseRow = [
  ar: string, en: string, providerId: string, startsInDays: number, days: number,
  trainees: number, cost: number, approved: number,
];

const COURSE_ROWS: CourseRow[] = [
  ["إعداد الميزانيات", "Budget preparation", "TP-1", -30, 4, 12, 2400, 2600],
  ["الأمن السيبراني", "Cybersecurity", "TP-2", -20, 5, 10, 4200, 4500],
  ["القيادة الإدارية", "Leadership", "TP-3", -5, 3, 15, 3100, 3300],
  ["تحليل البيانات", "Data analysis", "TP-2", 10, 5, 8, 2900, 3000],
  ["اللغة الإنجليزية", "English language", "TP-4", 15, 30, 20, 11250, 12000],
  ["إدارة الوقت", "Time management", "TP-1", -35, 2, 18, 900, 1000],
  ["خدمة العملاء", "Customer service", "TP-3", -28, 3, 16, 1700, 1750],
  ["إعداد التقارير المالية", "Financial reporting", "TP-1", 25, 3, 14, 2100, 2200],
];

export function seedCourses(): Course[] {
  const now = today();
  return COURSE_ROWS.map(([ar, en, providerId, startsIn, days, trainees, cost, approved], i) => ({
    id: `CR-${101 + i}`,
    title: { ar, en },
    providerId, trainees, cost, approved,
    startDate: addDays(now, startsIn),
    endDate: addDays(now, startsIn + days - 1),
  }));
}

type Row = [
  ar: string, en: string, type: TransactionType, department: Department, courseId: string, amount: number,
  receivedDaysAgo: number, dueInDays: number, status: Status, priority: Priority, employeeId: string, missing: DocumentKind[],
];

const ROWS: Row[] = [
  ["رسوم دورة إعداد الميزانيات", "Budget preparation course fees", "fees", "hr", "CR-101", 1840.5, 21, -7, "review", "urgent", "e1", []],
  ["رسوم دورة الأمن السيبراني", "Cybersecurity course fees", "fees", "it", "CR-102", 3260, 18, -4, "hold", "high", "e2", ["invoice"]],
  ["تعويض مصاريف مشاركين في دورة الميزانيات", "Budget course participant expenses", "travel", "training", "CR-101", 275.75, 15, -2, "approval", "normal", "e3", []],
  ["مكافأة مدرب الأمن السيبراني", "Cybersecurity trainer fee", "trainer", "training", "CR-102", 412.25, 12, -1, "payment", "high", "e5", []],
  ["رسوم دورة القيادة الإدارية", "Leadership course fees", "fees", "hr", "CR-103", 2100, 9, 1, "approval", "high", "e1", []],
  ["قاعة دورة القيادة الإدارية", "Leadership course venue", "venue", "hr", "CR-103", 680, 6, 2, "review", "normal", "e4", ["attendance"]],
  ["طباعة مواد دورة القيادة", "Leadership course materials", "materials", "training", "CR-103", 186.4, 5, 3, "payment", "normal", "e5", []],
  ["رسوم دورة تحليل البيانات", "Data analysis course fees", "fees", "it", "CR-104", 2140, 4, 8, "received", "normal", "e2", ["approval", "attendance"]],
  ["قاعة دورة تحليل البيانات", "Data analysis course venue", "venue", "it", "CR-104", 480, 3, 10, "review", "normal", "e1", []],
  ["ضيافة دورة الأمن السيبراني", "Cybersecurity course hospitality", "other", "services", "CR-102", 96.5, 2, 6, "received", "normal", "e4", ["invoice"]],
  ["نقل مشاركي دورة اللغة الإنجليزية", "English course participant transport", "travel", "hr", "CR-105", 64.25, 1, 12, "received", "normal", "e3", []],
  ["الدفعة الأولى لدورة اللغة الإنجليزية", "English course first instalment", "fees", "training", "CR-105", 5600, 1, 20, "received", "high", "e1", ["attendance"]],
  ["رسوم دورة إدارة الوقت", "Time management course fees", "fees", "hr", "CR-106", 640, 28, -10, "completed", "normal", "e5", []],
  ["رسوم دورة خدمة العملاء", "Customer service course fees", "fees", "services", "CR-107", 1325, 25, -6, "completed", "high", "e2", []],
  ["مواد دورة خدمة العملاء", "Customer service course materials", "materials", "services", "CR-107", 210, 19, -3, "completed", "normal", "e4", []],
];

const DOCUMENT_NAMES: Record<DocumentKind, string> = { invoice: "invoice.pdf", approval: "approval-letter.pdf", attendance: "attendance.pdf" };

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
  return ROWS.map(([ar, en, type, department, courseId, amount, age, due, status, priority, employeeId, missing], i) => {
    const receivedDate = addDays(now, -age);
    return {
      id: `FC-${String(1001 + i)}`,
      title: { ar, en },
      notes: { ar: "", en: "" },
      type, department, courseId, amount, receivedDate, status, priority, employeeId,
      dueDate: addDays(now, due),
      attachments: DOCUMENTS.filter((kind) => !missing.includes(kind)).map((kind) => ({
        id: `demo-${i}-${kind}`, kind, name: DOCUMENT_NAMES[kind], demo: true as const,
      })),
      history: buildHistory(status, receivedDate, age, employeeId),
    };
  });
}
