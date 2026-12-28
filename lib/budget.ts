import { isOpen } from "./transactions";
import type { Course, Transaction } from "./types";

export interface Budget {
  approved: number;
  /** Claims already paid. */
  spent: number;
  /** Claims recorded but not paid yet. */
  pending: number;
  /** Approved minus spent. */
  remaining: number;
}

// Dinars have three decimals; rounding hides floating-point dust.
const round = (n: number) => Math.round(n * 1000) / 1000;
export const sumAmounts = (claims: Transaction[]) => round(claims.reduce((sum, t) => sum + t.amount, 0));

export function budgetOf(courses: Course[], claims: Transaction[]): Budget {
  const ids = new Set(courses.map((c) => c.id));
  const mine = claims.filter((t) => ids.has(t.courseId));
  const approved = round(courses.reduce((sum, c) => sum + c.approved, 0));
  const spent = sumAmounts(mine.filter((t) => !isOpen(t)));
  return { approved, spent, pending: sumAmounts(mine.filter(isOpen)), remaining: round(approved - spent) };
}
