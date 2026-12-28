import { daysBetween, today } from "./dates";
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

/** Negative when the due date has passed. */
export const daysLeft = (t: Transaction) => daysBetween(today(), t.dueDate);

export const isPastDue = (dueDate: string) => dueDate < today();

export const isOverdue = (t: Transaction) => isOpen(t) && isPastDue(t.dueDate);

export const isDueSoon = (t: Transaction) =>
  isOpen(t) && daysLeft(t) >= 0 && daysLeft(t) <= DUE_SOON_DAYS;

export const byDueDate = (a: Transaction, b: Transaction) => a.dueDate.localeCompare(b.dueDate);
