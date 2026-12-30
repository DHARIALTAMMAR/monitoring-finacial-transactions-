import { daysBetween, today } from "./dates";
import { DOCUMENTS } from "./types";
import type { Status, Transaction } from "./types";

export const DUE_SOON_DAYS = 3;

export const NEXT_STATUS: Record<Status, Status | null> = {
  received: "review",
  review: "approval",
  hold: "review",
  approval: "payment",
  payment: "completed",
  completed: null,
};

export const isOpen = (t: Transaction) => t.status !== "completed";

/** Past the head of department: only the head may change its amount, delete it or reopen it. */
export const isApproved = (t: Transaction) => t.status === "payment" || t.status === "completed";

/** Negative when the due date has passed. */
export const daysLeft = (t: Transaction) => daysBetween(today(), t.dueDate);

export const isPastDue = (dueDate: string) => dueDate < today();

export const isOverdue = (t: Transaction) => isOpen(t) && isPastDue(t.dueDate);

export const isDueSoon = (t: Transaction) =>
  isOpen(t) && daysLeft(t) >= 0 && daysLeft(t) <= DUE_SOON_DAYS;

/** Required documents an open claim still lacks. */
export const missingDocuments = (t: Transaction) =>
  isOpen(t) ? DOCUMENTS.filter((kind) => !t.attachments.some((a) => a.kind === kind)) : [];

export const lacksDocuments = (t: Transaction) => missingDocuments(t).length > 0;

export const needsAttention = (t: Transaction) => isOverdue(t) || lacksDocuments(t);

export const byDueDate = (a: Transaction, b: Transaction) => a.dueDate.localeCompare(b.dueDate);
