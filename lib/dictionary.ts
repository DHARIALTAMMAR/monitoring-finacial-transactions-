import type { AuthAnswer } from "./auth";
import type { Prayer } from "./prayer";
import type { Department, DocumentKind, Lang, Priority, Role, StaffDepartment, Status, TransactionType } from "./types";

export const LANG_COOKIE = "lang";
export const toLang = (value?: string): Lang => (value === "en" ? "en" : "ar");

const ar = {
  appName: "مصروفات الدورات والمطالبات المالية",
  administration: "إدارة تنمية الموارد البشرية",
  department: "قسم التنسيق المالي",
  demoNote: "جميع البيانات تجريبية وغير حقيقية",
  skip: "انتقل إلى المحتوى",
  mainNav: "القائمة الرئيسية",
  loading: "جارٍ التحميل",
  auth: {
    title: "تسجيل الدخول", newTitle: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", passwordHint: "8 أحرف على الأقل",
    signIn: "دخول", signUp: "إنشاء الحساب", signOut: "تسجيل الخروج", busy: "لحظة…", noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب؟",
    answer: {
      bad: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", many: "محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.",
      down: "لم ينجح الطلب. حاول مرة أخرى.", short: "كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل.",
      taken: "لهذا البريد حساب من قبل. سجّل الدخول.", invalid: "البريد الإلكتروني غير صحيح.", closed: "لا يمكن إنشاء حساب بهذا البريد الآن.",
      unconfirmed: "أكّد بريدك من الرسالة التي وصلتك، ثم سجّل الدخول.", sent: "أرسلنا رسالة إلى بريدك. افتح الرابط فيها، ثم سجّل الدخول.",
    } as Record<AuthAnswer, string>,
  },
  sync: { load: "تعذّر الاتصال بقاعدة البيانات.", save: "لم يُحفظ التغيير. تحقق من الاتصال وحاول مرة أخرى.", retry: "تحديث البيانات" },
  nav: { home: "الرئيسية", courses: "الدورات", transactions: "المطالبات", workflow: "سير العمل", alerts: "التنبيهات", reports: "التقارير", team: "الموظفون", accounts: "الحسابات" },
  status: {
    received: "مستلمة", review: "قيد التدقيق", hold: "مستندات ناقصة",
    approval: "بانتظار الاعتماد", payment: "قيد الصرف", completed: "تم الصرف",
  } as Record<Status, string>,
  type: {
    fees: "رسوم دورة", trainer: "مكافأة مدرب", venue: "قاعة تدريب",
    materials: "مواد تدريبية", travel: "مصاريف مشاركين", other: "أخرى",
  } as Record<TransactionType, string>,
  dept: {
    maintenance: "الصيانة", it: "تقنية المعلومات", hr: "الموارد البشرية",
    stores: "المخازن", services: "الخدمات العامة", training: "التدريب",
  } as Record<Department, string>,
  staffDept: {
    finance: "التنسيق المالي", maintenance: "الصيانة", it: "تقنية المعلومات", hr: "الموارد البشرية",
    stores: "المخازن", services: "الخدمات العامة", training: "التدريب",
  } as Record<StaffDepartment, string>,
  profile: {
    title: "ملفي", info: "بياناتي", name: "الاسم", department: "القسم", birthDate: "تاريخ الميلاد", phone: "رقم الهاتف",
    madeUp: "نسخة تجريبية: اكتب بيانات وهمية، لا اسمك أو رقمك الحقيقي.", completeTitle: "أكمل بياناتك", save: "حفظ البيانات",
    badBirth: "أدخل تاريخ ميلاد صحيحًا", badPhone: "أدخل رقمًا من 8 إلى 15 خانة",
    remove: "حذف الحساب", removeAsk: "حذف حسابك وبياناتك نهائيًا؟ لا يمكن التراجع.",
  },
  role: { pending: "بانتظار الموافقة", employee: "موظف", head: "رئيس القسم" } as Record<Role, string>,
  accounts: {
    title: "الحسابات", intro: "وافق على الحسابات الجديدة وحدد دور كل شخص.", role: "الدور", approve: "الموافقة كموظف", stopped: "موقوف",
    waitingList: "بانتظار الموافقة", noneWaiting: "لا توجد حسابات جديدة", active: "الحسابات الفعّالة",
    lastHead: "هذا آخر رئيس قسم، فلا يمكن حذفه أو تغيير دوره", headOnly: "هذه الصفحة لرئيس القسم فقط",
    waitingTitle: "حسابك جديد", waiting: "حسابك بانتظار موافقة رئيس القسم", waitingHint: "ستظهر لك الدورات والمطالبات بعد الموافقة.",
  },
  priority: { normal: "عادية", high: "مهمة", urgent: "عاجلة" } as Record<Priority, string>,
  field: {
    id: "رقم المطالبة", title: "عنوان المطالبة", type: "نوع المطالبة", department: "الجهة الطالبة",
    amount: "المبلغ (د.ك)", receivedDate: "تاريخ الاستلام", dueDate: "تاريخ الاستحقاق",
    status: "الحالة", priority: "الأولوية", employee: "الموظف المسؤول", course: "الدورة", provider: "الجهة التدريبية", notes: "ملاحظات",
  },
  due: {
    late: (d: string) => `متأخرة ${d}`, left: (d: string) => `باقي ${d}`,
    today: "تستحق اليوم", done: "منتهية",
  },
  dateJoin: " الموافق ",
  age: { old: "قديمة", new: "جديدة", today: "اليوم", ago: (d: string) => `قبل ${d}` },
  home: {
    title: "نظرة عامة", intro: "حالة مطالبات القسم اليوم.",
    open: "مطالبات مفتوحة", overdue: "متأخرة", soon: "تستحق خلال 3 أيام",
    lateTitle: "مطالبات متأخرة تحتاج إلى إجراء", noLate: "لا توجد مطالبات متأخرة.",
    seeAll: "عرض كل التنبيهات", byStatus: "المطالبات حسب الحالة", byEmployee: "المطالبات المفتوحة لكل موظف",
    onTime: "في الموعد",
  },
  prayer: {
    title: "أوقات الصلاة في مدينة الكويت",
    names: { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" } as Record<Prayer, string>,
    next: (name: string, wait: string) => `الصلاة القادمة: ${name} بعد ${wait}`,
    note: "الأوقات محسوبة فلكيًا، وقد تختلف دقيقة أو دقيقتين عن التقويم الرسمي.",
  },
  list: {
    title: "المطالبات", intro: "ابحث عن أي مطالبة واعرف حالتها والموظف المسؤول عنها.",
    add: "تسجيل مطالبة", search: "بحث", searchHint: "رقم المطالبة أو عنوانها",
    allStatuses: "كل الحالات", openOnly: "المفتوحة", overdueOnly: "المتأخرة", soonOnly: "تستحق قريبًا", missingOnly: "ناقصة المستندات", allEmployees: "كل الموظفين",
    sort: "الترتيب", sortDue: "الأقرب استحقاقًا", sortNew: "الأحدث استلامًا", sortAmount: "الأعلى مبلغًا",
    count: "عدد النتائج", empty: "لا توجد مطالبات مطابقة", emptyHint: "غيّر كلمات البحث أو امسح عوامل التصفية.",
    clear: "مسح التصفية",
  },
  form: {
    newTitle: "تسجيل مطالبة جديدة", editTitle: "تعديل المطالبة",
    intro: "استخدم بيانات تجريبية فقط، ولا تُدخل أسماء حقيقية أو أرقامًا مدنية. ترفق الفواتير والمستندات بعد الحفظ.",
    simpleIntro: "استخدم بيانات تجريبية فقط، ولا تُدخل أسماء حقيقية أو أرقامًا مدنية.",
    save: "حفظ المطالبة", saveEdit: "حفظ التعديلات", cancel: "إلغاء",
    choose: "اختر", required: "هذا الحقل مطلوب", badAmount: "أدخل مبلغًا أكبر من صفر",
    badDue: "يجب ألا يسبق تاريخ الاستحقاق تاريخ الاستلام", future: "لا يمكن أن يكون تاريخ الاستلام في المستقبل",
    civilId: "احذف الرقم المكوّن من 12 رقمًا، فقد يكون رقمًا مدنيًا", optional: "اختياري", approvedAmount: "معتمد، لا يغيّره إلا رئيس القسم",
  },
  detail: {
    back: "العودة إلى المطالبات", edit: "تعديل", remove: "حذف", removeAsk: "حذف هذه المطالبة نهائيًا؟",
    yes: "نعم", no: "لا", info: "بيانات المطالبة", progress: "مراحل المطالبة",
    history: "سجل الإجراءات", missing: "المطالبة غير موجودة", missingHint: "ربما حُذفت أو أن الرقم غير صحيح.",
    assigned: "أُسندت المطالبة إلى", noNotes: "لا توجد ملاحظات",
    holdNote: "المطالبة متوقفة حتى وصول المستندات المطلوبة.",
  },
  docs: {
    title: "المستندات والفواتير", missing: "ينقصها", none: "لم يُرفق بعد", attach: "إرفاق ملف", open: "فتح", remove: "حذف",
    demo: "مستند تجريبي", rules: "ملفات PDF أو صور JPG وPNG، بحد أقصى 10 ميغابايت.",
    badType: "نوع الملف غير مقبول. اختر PDF أو JPG أو PNG.", tooBig: "حجم الملف أكبر من 10 ميغابايت.",
    failed: "تعذّر حفظ الملف. حاول مرة أخرى.", saving: "جارٍ الرفع…",
    kind: { invoice: "الفاتورة", approval: "كتاب الاعتماد", attendance: "كشف الحضور" } as Record<DocumentKind, string>,
  },
  budget: {
    title: "ميزانية الدورات", approved: "المبلغ المعتمد", spent: "المصروف", pending: "قيد الإجراء", remaining: "المتبقي",
    available: (money: string) => `المتاح للمطالبات الجديدة في هذه الدورة: ${money}`,
    over: (money: string) => `المبلغ يتجاوز المتاح في هذه الدورة، وهو ${money}`,
    exceeded: "المطالبات تتجاوز المبلغ المعتمد",
  },
  course: {
    title: "الدورات التدريبية", intro: "بيانات كل دورة والجهة التدريبية والمبالغ المعتمدة والمصروفة والمتبقية.",
    add: "تسجيل دورة", newTitle: "تسجيل دورة جديدة", editTitle: "تعديل الدورة", back: "العودة إلى الدورات", info: "بيانات الدورة",
    name: "اسم الدورة", start: "تاريخ البداية", end: "تاريخ النهاية", trainees: "عدد المتدربين", cost: "تكلفة الدورة (د.ك)",
    approved: "المبلغ المعتمد (د.ك)", save: "حفظ الدورة", searchHint: "اسم الدورة أو رقمها", allProviders: "كل الجهات",
    badEnd: "يجب ألا يسبق تاريخ النهاية تاريخ البداية", badTrainees: "أدخل عددًا صحيحًا أكبر من صفر",
    empty: "لا توجد دورات مطابقة", claims: "مطالبات الدورة", noClaims: "لا توجد مطالبات لهذه الدورة.", addClaim: "تسجيل مطالبة",
    missing: "الدورة غير موجودة", removeAsk: "حذف هذه الدورة نهائيًا؟", inUse: "لا يمكن حذف الدورة لأن لها مطالبات مسجلة.", noProvider: "سجّل جهة تدريبية أولًا.",
  },
  provider: {
    title: "الجهات التدريبية", intro: "المعاهد والمراكز التي تقدّم الدورات.", name: "اسم الجهة", add: "إضافة جهة", save: "حفظ", edit: "تعديل",
    courses: "عدد الدورات", removeAsk: "حذف هذه الجهة؟", inUse: "لا تُحذف جهة لها دورات مسجلة.", duplicate: "هذه الجهة مسجلة من قبل",
  },
  report: {
    title: "التقارير والإحصائيات", intro: "ملخص مالي للدورات والمطالبات، ويمكن تصديره.", pdf: "تصدير PDF", excel: "تصدير Excel",
    pdfHint: "عند تصدير PDF اختر «حفظ بصيغة PDF» في نافذة الطباعة.", preparing: "جارٍ إعداد الملف…", failed: "تعذّر إعداد ملف Excel. حاول مرة أخرى.",
    from: "دورات تبدأ من", to: "دورات تبدأ حتى", summary: "الملخص المالي", byProvider: "المصروف حسب الجهة التدريبية", byType: "المصروف حسب نوع المطالبة",
    courses: "تفاصيل الدورات", claims: "تفاصيل المطالبات", total: "الإجمالي", date: "تاريخ التقرير", fileName: "تقرير-الدورات-والمطالبات",
    count: "العدد", empty: "لا توجد دورات ضمن هذه التصفية.", hijri: "هجري", unlinked: "بدون دورة",
  },
  action: {
    moveTo: (s: string) => `نقل إلى: ${s}`, approve: "اعتماد المطالبة", headApproves: "بانتظار اعتماد رئيس القسم", hold: "طلب مستندات", reopen: "إعادة فتح المطالبة",
  },
  workflow: { title: "سير العمل", intro: "انقل كل مطالبة إلى مرحلتها التالية.", empty: "لا توجد مطالبات في هذه المرحلة", more: "عرض الكل" },
  alerts: {
    title: "التنبيهات", intro: "المطالبات المتأخرة، والناقصة المستندات، والتي اقترب موعدها.",
    overdue: "متأخرة", soon: "تستحق خلال 3 أيام", missing: "مستندات ناقصة", noMissing: "كل المستندات مكتملة.", attention: "تحتاج إلى إجراء", noSoon: "لا توجد مطالبات تستحق قريبًا.", received: "استُلمت في", due: "استحقاقها",
  },
  team: { title: "الموظفون", intro: "المطالبات المسندة إلى كل موظف.", open: "مفتوحة", overdue: "متأخرة", completed: "تم صرفها", view: "عرض المطالبات" },
  notFound: { title: "الصفحة غير موجودة", home: "العودة إلى الرئيسية" },
};

export type Dictionary = typeof ar;

const en: Dictionary = {
  appName: "Training Costs and Claims",
  administration: "Human Resources Development",
  department: "Financial Coordination",
  demoNote: "All data here is made up",
  skip: "Skip to content",
  mainNav: "Main menu",
  loading: "Loading",
  auth: {
    title: "Sign in", newTitle: "Create account", email: "Email", password: "Password", passwordHint: "at least 8 characters",
    signIn: "Sign in", signUp: "Create account", signOut: "Log out", busy: "One moment…", noAccount: "No account yet?", haveAccount: "Already have an account?",
    answer: {
      bad: "The email or password is not correct.", many: "Too many tries. Wait a little, then try again.",
      down: "That did not work. Try again.", short: "The password is too weak. Use at least 8 characters.",
      taken: "This email already has an account. Sign in.", invalid: "The email address is not valid.", closed: "An account cannot be made with this email right now.",
      unconfirmed: "Confirm your email from the message we sent, then sign in.", sent: "We sent you an email. Open the link in it, then sign in.",
    },
  },
  sync: { load: "Could not reach the database.", save: "The change was not saved. Check the connection and try again.", retry: "Refresh data" },
  nav: { home: "Home", courses: "Courses", transactions: "Claims", workflow: "Workflow", alerts: "Alerts", reports: "Reports", team: "Team", accounts: "Accounts" },
  status: {
    received: "Received", review: "In audit", hold: "Documents missing",
    approval: "Awaiting approval", payment: "In payment", completed: "Paid",
  },
  type: {
    fees: "Course fees", trainer: "Trainer fee", venue: "Training venue",
    materials: "Course materials", travel: "Participant expenses", other: "Other",
  },
  dept: {
    maintenance: "Maintenance", it: "Information technology", hr: "Human resources",
    stores: "Stores", services: "General services", training: "Training",
  },
  staffDept: {
    finance: "Financial Coordination", maintenance: "Maintenance", it: "Information technology", hr: "Human resources",
    stores: "Stores", services: "General services", training: "Training",
  },
  profile: {
    title: "My profile", info: "My details", name: "Name", department: "Department", birthDate: "Date of birth", phone: "Phone number",
    madeUp: "Demo version: enter made-up details, not your real name or number.", completeTitle: "Complete your details", save: "Save details",
    badBirth: "Enter a correct date of birth", badPhone: "Enter a number of 8 to 15 digits",
    remove: "Delete account", removeAsk: "Delete your account and details for good? This cannot be undone.",
  },
  role: { pending: "Waiting for approval", employee: "Employee", head: "Head of department" },
  accounts: {
    title: "Accounts", intro: "Approve new accounts and choose each person's role.", role: "Role", approve: "Approve as employee", stopped: "Stopped",
    waitingList: "Waiting for approval", noneWaiting: "No new accounts", active: "Active accounts",
    lastHead: "This is the last head of department, so it cannot be deleted or given another role", headOnly: "This page is only for the head of department",
    waitingTitle: "Your account is new", waiting: "Your account is waiting for the head of department", waitingHint: "Courses and claims appear here once it is approved.",
  },
  priority: { normal: "Normal", high: "High", urgent: "Urgent" },
  field: {
    id: "Reference", title: "Title", type: "Type", department: "Requesting department",
    amount: "Amount (KWD)", receivedDate: "Date received", dueDate: "Due date",
    status: "Status", priority: "Priority", employee: "Assigned to", course: "Course", provider: "Training provider", notes: "Notes",
  },
  due: {
    late: (d) => `${d} late`, left: (d) => `${d} left`,
    today: "Due today", done: "Closed",
  },
  dateJoin: ", ",
  age: { old: "Old", new: "New", today: "today", ago: (d) => `${d} ago` },
  home: {
    title: "Overview", intro: "Where the department's claims stand today.",
    open: "Open claims", overdue: "Overdue", soon: "Due within 3 days",
    lateTitle: "Overdue claims that need action", noLate: "Nothing is overdue.",
    seeAll: "See all alerts", byStatus: "Claims by status", byEmployee: "Open claims per employee",
    onTime: "On time",
  },
  prayer: {
    title: "Prayer times in Kuwait City",
    names: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" },
    next: (name, wait) => `Next prayer: ${name} in ${wait}`,
    note: "Times are calculated and may differ from the official calendar by a minute or two.",
  },
  list: {
    title: "Claims", intro: "Find any claim, its status and who is responsible for it.",
    add: "Record claim", search: "Search", searchHint: "Reference or title",
    allStatuses: "All statuses", openOnly: "Open", overdueOnly: "Overdue", soonOnly: "Due soon", missingOnly: "Missing documents", allEmployees: "All employees",
    sort: "Sort by", sortDue: "Due soonest", sortNew: "Newest received", sortAmount: "Highest amount",
    count: "Results", empty: "No matching claims", emptyHint: "Change the search words or clear the filters.",
    clear: "Clear filters",
  },
  form: {
    newTitle: "Record a new claim", editTitle: "Edit claim",
    intro: "Use made-up data only. Do not enter real names or civil IDs. Attach invoices and documents after saving.",
    simpleIntro: "Use made-up data only. Do not enter real names or civil IDs.",
    save: "Save claim", saveEdit: "Save changes", cancel: "Cancel",
    choose: "Choose", required: "This field is required", badAmount: "Enter an amount above zero",
    badDue: "The due date cannot be before the date received", future: "The date received cannot be in the future",
    civilId: "Remove the 12-digit number. It could be a civil ID", optional: "optional", approvedAmount: "approved, only the head of department can change it",
  },
  detail: {
    back: "Back to claims", edit: "Edit", remove: "Delete", removeAsk: "Delete this claim for good?",
    yes: "Yes", no: "No", info: "Claim details", progress: "Stages",
    history: "Activity log", missing: "Claim not found", missingHint: "It may have been deleted, or the reference is wrong.",
    assigned: "Assigned to", noNotes: "No notes",
    holdNote: "Paused until the requested documents arrive.",
  },
  docs: {
    title: "Documents and invoices", missing: "Missing", none: "Not attached yet", attach: "Attach file", open: "Open", remove: "Remove",
    demo: "Demo document", rules: "PDF, JPG or PNG files up to 10 MB.",
    badType: "This file type is not accepted. Choose a PDF, JPG or PNG.", tooBig: "The file is larger than 10 MB.",
    failed: "The file could not be saved. Try again.", saving: "Uploading…",
    kind: { invoice: "Invoice", approval: "Approval letter", attendance: "Attendance sheet" },
  },
  budget: {
    title: "Course budget", approved: "Approved", spent: "Spent", pending: "In progress", remaining: "Remaining",
    available: (money) => `Available for new claims on this course: ${money}`,
    over: (money) => `The amount is above what this course has available, ${money}`,
    exceeded: "Claims are above the approved amount",
  },
  course: {
    title: "Training courses", intro: "Each course, its provider, and what is approved, spent and remaining.",
    add: "Record course", newTitle: "Record a new course", editTitle: "Edit course", back: "Back to courses", info: "Course details",
    name: "Course name", start: "Start date", end: "End date", trainees: "Trainees", cost: "Course cost (KWD)",
    approved: "Approved amount (KWD)", save: "Save course", searchHint: "Course name or reference", allProviders: "All providers",
    badEnd: "The end date cannot be before the start date", badTrainees: "Enter a whole number above zero",
    empty: "No matching courses", claims: "Claims for this course", noClaims: "This course has no claims.", addClaim: "Record claim",
    missing: "Course not found", removeAsk: "Delete this course for good?", inUse: "This course has claims, so it cannot be deleted.", noProvider: "Record a training provider first.",
  },
  provider: {
    title: "Training providers", intro: "The institutes and centres that run the courses.", name: "Provider name", add: "Add provider", save: "Save", edit: "Edit",
    courses: "Courses", removeAsk: "Delete this provider?", inUse: "A provider with courses cannot be deleted.", duplicate: "This provider is already recorded",
  },
  report: {
    title: "Reports and statistics", intro: "A financial summary of courses and claims, ready to export.", pdf: "Export PDF", excel: "Export Excel",
    pdfHint: "To export a PDF, choose “Save as PDF” in the print window.", preparing: "Preparing the file…", failed: "The Excel file could not be prepared. Try again.",
    from: "Courses starting from", to: "Courses starting up to", summary: "Financial summary", byProvider: "Spent by training provider", byType: "Spent by claim type",
    courses: "Course details", claims: "Claim details", total: "Total", date: "Report date", fileName: "courses-and-claims-report",
    count: "Count", empty: "No courses match these filters.", hijri: "Hijri", unlinked: "No course",
  },
  action: { moveTo: (s) => `Move to: ${s}`, approve: "Approve claim", headApproves: "Waiting for the head of department to approve", hold: "Request documents", reopen: "Reopen claim" },
  workflow: { title: "Workflow", intro: "Move each claim on to its next stage.", empty: "Nothing at this stage", more: "See all" },
  alerts: {
    title: "Alerts", intro: "Claims that are overdue, missing documents, or due soon.",
    overdue: "Overdue", soon: "Due within 3 days", missing: "Missing documents", noMissing: "All documents are in place.", attention: "need action", noSoon: "Nothing is due soon.", received: "Received", due: "Due",
  },
  team: { title: "Team", intro: "Claims assigned to each employee.", open: "Open", overdue: "Overdue", completed: "Paid", view: "View claims" },
  notFound: { title: "Page not found", home: "Back to home" },
};

export const dictionaries: Record<Lang, Dictionary> = { ar, en };
