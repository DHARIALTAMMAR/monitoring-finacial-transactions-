import { hasCivilId } from "./civil-id";
import { STAFF_DEPARTMENTS, type ProfileInput, type StaffDepartment } from "./types";

export type ProfileValues = Record<keyof ProfileInput, string>;
export type ProfileProblem = "required" | "civilId" | "badBirth" | "badPhone";

export const EMPTY_PROFILE: ProfileValues = { name: "", department: "", birthDate: "", phone: "" };

/** Digits only, in Western numerals, with the leading + when there is one. */
const cleanPhone = (text: string) =>
  text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[\s()-]/g, "");

/** What is wrong with each answer. Used by the form and again by the server. */
export function checkProfile(v: ProfileValues) {
  const problems: Partial<Record<keyof ProfileInput, ProfileProblem>> = {};
  for (const key of ["name", "department", "birthDate", "phone"] as const) if (!v[key].trim()) problems[key] = "required";
  if (hasCivilId(v.name)) problems.name = "civilId";
  if (v.birthDate && !(v.birthDate >= "1900-01-01" && Date.parse(v.birthDate) <= Date.now())) problems.birthDate = "badBirth";
  const phone = cleanPhone(v.phone);
  // Twelve digits without a + look like a civil ID.
  if (phone && /^\d{12}$/.test(phone)) problems.phone = "civilId";
  else if (phone && !/^\+?\d{8,15}$/.test(phone)) problems.phone = "badPhone";
  return problems;
}

/** The answers ready to save, or `null` when something is wrong with them. */
export function toProfile(v: ProfileValues): ProfileInput | null {
  if (Object.keys(checkProfile(v)).length > 0 || !STAFF_DEPARTMENTS.includes(v.department as StaffDepartment)) return null;
  return { name: v.name.trim().slice(0, 80), department: v.department as StaffDepartment, birthDate: v.birthDate, phone: cleanPhone(v.phone) };
}
