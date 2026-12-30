export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;

export const FLOW = ["received", "review", "approval", "payment", "completed"] as const;
export const STATUSES = ["received", "review", "hold", "approval", "payment", "completed"] as const;
export type Status = (typeof STATUSES)[number];

export const TYPES = ["fees", "trainer", "venue", "materials", "travel", "other"] as const;
export type TransactionType = (typeof TYPES)[number];

export const DEPARTMENTS = ["maintenance", "it", "hr", "stores", "services", "training"] as const;
export type Department = (typeof DEPARTMENTS)[number];

/** The coordination team's own department joins the ones that send claims. */
export const STAFF_DEPARTMENTS = ["finance", ...DEPARTMENTS] as const;
export type StaffDepartment = (typeof STAFF_DEPARTMENTS)[number];

export const PRIORITIES = ["normal", "high", "urgent"] as const;
export type Priority = (typeof PRIORITIES)[number];

/** Documents every claim needs before it can be paid. */
export const DOCUMENTS = ["invoice", "approval", "attendance"] as const;
export type DocumentKind = (typeof DOCUMENTS)[number];

export interface Attachment {
  id: string;
  kind: DocumentKind;
  name: string;
  /** Made-up document from the demo data, with no file behind it. */
  demo?: true;
}

export interface Provider {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  title: string;
  providerId: string;
  startDate: string;
  endDate: string;
  trainees: number;
  cost: number;
  approved: number;
}

export type CourseInput = Omit<Course, "id">;

export interface Employee {
  id: string;
  name: Localized;
  role: Localized;
}

export interface HistoryEvent {
  date: string;
  kind: "status" | "assign";
  status: Status;
  employeeId: string;
}

/** Dates are local calendar days written as YYYY-MM-DD. */
export interface Transaction {
  id: string;
  title: string;
  notes: string;
  type: TransactionType;
  department: Department;
  amount: number;
  receivedDate: string;
  dueDate: string;
  status: Status;
  priority: Priority;
  employeeId: string;
  courseId: string;
  attachments: Attachment[];
  history: HistoryEvent[];
}

export type TransactionInput = Omit<Transaction, "id" | "status" | "attachments" | "history">;

export interface ProfileInput {
  name: string;
  department: StaffDepartment;
  birthDate: string;
  phone: string;
}

/** 'pending' waits for the head of department and sees no data. */
export const ROLES = ["pending", "employee", "head"] as const;
export type Role = (typeof ROLES)[number];

/** Someone with an account, as the head of department sees them. */
export interface Account {
  id: string;
  name: string;
  department: StaffDepartment;
  role: Role;
  email: string;
}

/** The signed-in person. */
export interface Profile extends ProfileInput {
  email: string;
  role: Role;
}

/** Everything the screens work with. */
export interface AppData {
  providers: Provider[];
  courses: Course[];
  claims: Transaction[];
  /** `null` for an account that has not given its details yet. */
  profile: Profile | null;
  /** Empty for everyone but the head of department. */
  accounts: Account[];
}
