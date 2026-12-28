import type { Prayer } from "./prayer";
import type { Department, Lang, Priority, Status, TransactionType } from "./types";

export const LANG_COOKIE = "lang";
export const toLang = (value?: string): Lang => (value === "en" ? "en" : "ar");

const ar = {
  appName: "متابعة المعاملات المالية",
  department: "قسم التنسيق المالي",
  demoNote: "جميع البيانات تجريبية وغير حقيقية",
  skip: "انتقل إلى المحتوى",
  mainNav: "القائمة الرئيسية",
  loading: "جارٍ التحميل",
  nav: { home: "الرئيسية", transactions: "المعاملات", workflow: "سير العمل", alerts: "التنبيهات", team: "الموظفون" },
  status: {
    received: "مستلمة", review: "قيد المراجعة", hold: "بانتظار مستندات",
    approval: "بانتظار الاعتماد", payment: "قيد الصرف", completed: "مكتملة",
  } as Record<Status, string>,
  type: {
    invoice: "فاتورة", voucher: "سند صرف", purchase: "طلب شراء",
    transfer: "تحويل ميزانية", reimbursement: "تعويض مصاريف", contract: "عقد",
  } as Record<TransactionType, string>,
  dept: {
    maintenance: "الصيانة", it: "تقنية المعلومات", hr: "الموارد البشرية",
    stores: "المخازن", services: "الخدمات العامة", training: "التدريب",
  } as Record<Department, string>,
  priority: { normal: "عادية", high: "مهمة", urgent: "عاجلة" } as Record<Priority, string>,
  field: {
    id: "رقم المعاملة", title: "عنوان المعاملة", type: "نوع المعاملة", department: "الجهة الطالبة",
    amount: "المبلغ (د.ك)", receivedDate: "تاريخ الاستلام", dueDate: "تاريخ الاستحقاق",
    status: "الحالة", priority: "الأولوية", employee: "الموظف المسؤول", notes: "ملاحظات",
  },
  due: {
    late: (d: string) => `متأخرة ${d}`, left: (d: string) => `باقي ${d}`,
    today: "تستحق اليوم", done: "منتهية",
  },
  dateJoin: " الموافق ",
  age: { old: "قديمة", new: "جديدة", today: "اليوم", ago: (d: string) => `قبل ${d}` },
  home: {
    title: "نظرة عامة", intro: "حالة معاملات القسم اليوم.",
    open: "معاملات مفتوحة", overdue: "متأخرة", soon: "تستحق خلال 3 أيام", completed: "مكتملة",
    lateTitle: "معاملات متأخرة تحتاج إلى إجراء", noLate: "لا توجد معاملات متأخرة.",
    seeAll: "عرض كل التنبيهات", byStatus: "المعاملات حسب الحالة", byEmployee: "المعاملات المفتوحة لكل موظف",
    onTime: "في الموعد", reset: "استعادة البيانات التجريبية", resetAsk: "سيُحذف كل ما أدخلته. متابعة؟",
  },
  prayer: {
    title: "أوقات الصلاة في مدينة الكويت",
    names: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" } as Record<Prayer, string>,
    next: (name: string, wait: string) => `الصلاة القادمة: ${name} بعد ${wait}`,
    note: "الأوقات محسوبة فلكيًا، وقد تختلف دقيقة أو دقيقتين عن التقويم الرسمي.",
  },
  list: {
    title: "المعاملات", intro: "ابحث عن أي معاملة واعرف حالتها والموظف المسؤول عنها.",
    add: "تسجيل معاملة", search: "بحث", searchHint: "رقم المعاملة أو عنوانها",
    allStatuses: "كل الحالات", openOnly: "المفتوحة", overdueOnly: "المتأخرة", soonOnly: "تستحق قريبًا", allEmployees: "كل الموظفين",
    sort: "الترتيب", sortDue: "الأقرب استحقاقًا", sortNew: "الأحدث استلامًا", sortAmount: "الأعلى مبلغًا",
    count: "عدد النتائج", empty: "لا توجد معاملات مطابقة", emptyHint: "غيّر كلمات البحث أو امسح عوامل التصفية.",
    clear: "مسح التصفية",
  },
  form: {
    newTitle: "تسجيل معاملة جديدة", editTitle: "تعديل المعاملة",
    intro: "استخدم بيانات تجريبية فقط، ولا تُدخل أسماء حقيقية أو أرقامًا مدنية.",
    save: "حفظ المعاملة", saveEdit: "حفظ التعديلات", cancel: "إلغاء",
    choose: "اختر", required: "هذا الحقل مطلوب", badAmount: "أدخل مبلغًا أكبر من صفر",
    badDue: "يجب ألا يسبق تاريخ الاستحقاق تاريخ الاستلام", future: "لا يمكن أن يكون تاريخ الاستلام في المستقبل",
    civilId: "احذف الرقم المكوّن من 12 رقمًا، فقد يكون رقمًا مدنيًا", optional: "اختياري",
  },
  detail: {
    back: "العودة إلى المعاملات", edit: "تعديل", remove: "حذف", removeAsk: "حذف هذه المعاملة نهائيًا؟",
    yes: "نعم", no: "لا", info: "بيانات المعاملة", progress: "مراحل المعاملة",
    history: "سجل الإجراءات", missing: "المعاملة غير موجودة", missingHint: "ربما حُذفت أو أن الرقم غير صحيح.",
    assigned: "أُسندت المعاملة إلى", noNotes: "لا توجد ملاحظات",
    holdNote: "المعاملة متوقفة حتى وصول المستندات المطلوبة.",
  },
  action: {
    moveTo: (s: string) => `نقل إلى: ${s}`, hold: "طلب مستندات", reopen: "إعادة فتح المعاملة",
  },
  workflow: { title: "سير العمل", intro: "انقل كل معاملة إلى مرحلتها التالية.", empty: "لا توجد معاملات في هذه المرحلة", more: "عرض الكل" },
  alerts: {
    title: "التنبيهات", intro: "المعاملات المتأخرة والتي اقترب موعدها، مع تاريخ استلام كل منها.",
    overdue: "متأخرة", soon: "تستحق خلال 3 أيام", noSoon: "لا توجد معاملات تستحق قريبًا.", received: "استُلمت في", due: "استحقاقها",
  },
  team: { title: "الموظفون", intro: "المعاملات المسندة إلى كل موظف.", open: "مفتوحة", overdue: "متأخرة", completed: "مكتملة", view: "عرض المعاملات" },
  notFound: { title: "الصفحة غير موجودة", home: "العودة إلى الرئيسية" },
};

export type Dictionary = typeof ar;

const en: Dictionary = {
  appName: "Financial Transactions Tracker",
  department: "Financial Coordination",
  demoNote: "All data here is made up",
  skip: "Skip to content",
  mainNav: "Main menu",
  loading: "Loading",
  nav: { home: "Home", transactions: "Transactions", workflow: "Workflow", alerts: "Alerts", team: "Team" },
  status: {
    received: "Received", review: "Under review", hold: "Awaiting documents",
    approval: "Awaiting approval", payment: "In payment", completed: "Completed",
  },
  type: {
    invoice: "Invoice", voucher: "Payment voucher", purchase: "Purchase request",
    transfer: "Budget transfer", reimbursement: "Reimbursement", contract: "Contract",
  },
  dept: {
    maintenance: "Maintenance", it: "Information technology", hr: "Human resources",
    stores: "Stores", services: "General services", training: "Training",
  },
  priority: { normal: "Normal", high: "High", urgent: "Urgent" },
  field: {
    id: "Reference", title: "Title", type: "Type", department: "Requesting department",
    amount: "Amount (KWD)", receivedDate: "Date received", dueDate: "Due date",
    status: "Status", priority: "Priority", employee: "Assigned to", notes: "Notes",
  },
  due: {
    late: (d) => `${d} late`, left: (d) => `${d} left`,
    today: "Due today", done: "Closed",
  },
  dateJoin: ", ",
  age: { old: "Old", new: "New", today: "today", ago: (d) => `${d} ago` },
  home: {
    title: "Overview", intro: "Where the department's transactions stand today.",
    open: "Open transactions", overdue: "Overdue", soon: "Due within 3 days", completed: "Completed",
    lateTitle: "Overdue transactions that need action", noLate: "Nothing is overdue.",
    seeAll: "See all alerts", byStatus: "Transactions by status", byEmployee: "Open transactions per employee",
    onTime: "On time", reset: "Restore demo data", resetAsk: "This removes everything you entered. Continue?",
  },
  prayer: {
    title: "Prayer times in Kuwait City",
    names: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" },
    next: (name, wait) => `Next prayer: ${name} in ${wait}`,
    note: "Times are calculated and may differ from the official calendar by a minute or two.",
  },
  list: {
    title: "Transactions", intro: "Find any transaction, its status and who is responsible for it.",
    add: "Record transaction", search: "Search", searchHint: "Reference or title",
    allStatuses: "All statuses", openOnly: "Open", overdueOnly: "Overdue", soonOnly: "Due soon", allEmployees: "All employees",
    sort: "Sort by", sortDue: "Due soonest", sortNew: "Newest received", sortAmount: "Highest amount",
    count: "Results", empty: "No matching transactions", emptyHint: "Change the search words or clear the filters.",
    clear: "Clear filters",
  },
  form: {
    newTitle: "Record a new transaction", editTitle: "Edit transaction",
    intro: "Use made-up data only. Do not enter real names or civil IDs.",
    save: "Save transaction", saveEdit: "Save changes", cancel: "Cancel",
    choose: "Choose", required: "This field is required", badAmount: "Enter an amount above zero",
    badDue: "The due date cannot be before the date received", future: "The date received cannot be in the future",
    civilId: "Remove the 12-digit number. It could be a civil ID", optional: "optional",
  },
  detail: {
    back: "Back to transactions", edit: "Edit", remove: "Delete", removeAsk: "Delete this transaction for good?",
    yes: "Yes", no: "No", info: "Transaction details", progress: "Stages",
    history: "Activity log", missing: "Transaction not found", missingHint: "It may have been deleted, or the reference is wrong.",
    assigned: "Assigned to", noNotes: "No notes",
    holdNote: "Paused until the requested documents arrive.",
  },
  action: { moveTo: (s) => `Move to: ${s}`, hold: "Request documents", reopen: "Reopen transaction" },
  workflow: { title: "Workflow", intro: "Move each transaction on to its next stage.", empty: "Nothing at this stage", more: "See all" },
  alerts: {
    title: "Alerts", intro: "Overdue and soon-due transactions, with the date each was received.",
    overdue: "Overdue", soon: "Due within 3 days", noSoon: "Nothing is due soon.", received: "Received", due: "Due",
  },
  team: { title: "Team", intro: "Transactions assigned to each employee.", open: "Open", overdue: "Overdue", completed: "Completed", view: "View transactions" },
  notFound: { title: "Page not found", home: "Back to home" },
};

export const dictionaries: Record<Lang, Dictionary> = { ar, en };
