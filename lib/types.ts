export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;

export const FLOW = ["received", "review", "approval", "payment", "completed"] as const;
export const STATUSES = ["received", "review", "hold", "approval", "payment", "completed"] as const;
export type Status = (typeof STATUSES)[number];

export const TYPES = ["invoice", "voucher", "purchase", "transfer", "reimbursement", "contract"] as const;
export type TransactionType = (typeof TYPES)[number];

export const DEPARTMENTS = ["maintenance", "it", "hr", "stores", "services", "training"] as const;
export type Department = (typeof DEPARTMENTS)[number];

export const PRIORITIES = ["normal", "high", "urgent"] as const;
export type Priority = (typeof PRIORITIES)[number];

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
  title: Localized;
  notes: Localized;
  type: TransactionType;
  department: Department;
  amount: number;
  receivedDate: string;
  dueDate: string;
  status: Status;
  priority: Priority;
  employeeId: string;
  history: HistoryEvent[];
}

export interface TransactionInput {
  title: string;
  notes: string;
  type: TransactionType;
  department: Department;
  amount: number;
  receivedDate: string;
  dueDate: string;
  priority: Priority;
  employeeId: string;
}
