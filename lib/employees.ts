import type { Employee } from "./types";

// Made-up people. Never put real names or civil IDs here.
export const EMPLOYEES: Employee[] = [
  { id: "e1", name: { ar: "نورة المثال", en: "Noura Sample" }, role: { ar: "منسق مالي أول", en: "Senior financial coordinator" } },
  { id: "e2", name: { ar: "سالم النموذج", en: "Salem Template" }, role: { ar: "منسق مالي", en: "Financial coordinator" } },
  { id: "e3", name: { ar: "ريم التجربة", en: "Reem Demo" }, role: { ar: "مدقق مطالبات", en: "Claims auditor" } },
  { id: "e4", name: { ar: "بدر العينة", en: "Bader Specimen" }, role: { ar: "مسؤول الصرف", en: "Payments officer" } },
];
