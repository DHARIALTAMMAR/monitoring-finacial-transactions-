import "server-only";
import type { AppData, Attachment, Course, HistoryEvent, Provider, Transaction } from "@/lib/types";
import { database, unwrap } from "./supabase";

/** The app shows FC-1001 where the database holds 1001. */
export const PREFIX = { provider: "TP-", course: "CR-", claim: "FC-" } as const;

interface CourseRow {
  id: number; provider_id: number; title: string; start_date: string; end_date: string;
  trainees: number; cost: number; approved_amount: number;
}

interface ClaimRow extends Pick<Transaction, "title" | "type" | "department" | "amount" | "status" | "priority"> {
  id: number; course_id: number; received_date: string; due_date: string; employee_id: string; notes: string | null;
  claim_documents: { id: number; kind: Attachment["kind"]; file_name: string; file_path: string }[];
  claim_history: { id: number; event_date: string; kind: HistoryEvent["kind"]; status: HistoryEvent["status"]; employee_id: string }[];
}

const PAGE = 1000;

/** Supabase answers with at most 1000 rows, so longer tables are read in pages. */
async function readAll<Row>(table: string, columns: string, newestFirst: boolean) {
  const db = await database();
  const rows: Row[] = [];
  for (;;) {
    const page = unwrap(await db.from(table).select(columns)
      .order("id", { ascending: !newestFirst }).range(rows.length, rows.length + PAGE - 1)) as Row[];
    rows.push(...page);
    if (page.length < PAGE) return rows;
  }
}

const toCourse = (row: CourseRow): Course => ({
  id: PREFIX.course + row.id, title: row.title, providerId: PREFIX.provider + row.provider_id,
  startDate: row.start_date, endDate: row.end_date, trainees: row.trainees, cost: row.cost, approved: row.approved_amount,
});

const byId = (a: { id: number }, b: { id: number }) => a.id - b.id;

const toClaim = (row: ClaimRow): Transaction => ({
  id: PREFIX.claim + row.id, title: row.title, notes: row.notes ?? "", type: row.type, department: row.department,
  amount: row.amount, receivedDate: row.received_date, dueDate: row.due_date, status: row.status, priority: row.priority,
  employeeId: row.employee_id, courseId: PREFIX.course + row.course_id,
  attachments: row.claim_documents.sort(byId).map((d) => ({
    id: String(d.id), kind: d.kind, name: d.file_name, ...(d.file_path.startsWith("demo/") && { demo: true as const }),
  })),
  history: row.claim_history.sort(byId).map((h) => ({
    date: h.event_date, kind: h.kind, status: h.status, employeeId: h.employee_id,
  })),
});

export async function readData(): Promise<AppData> {
  const [providers, courses, claims] = await Promise.all([
    readAll<{ id: number; name: string }>("providers", "id, name", false),
    readAll<CourseRow>("courses", "*", true),
    readAll<ClaimRow>("claims", "*, claim_documents(*), claim_history(*)", true),
  ]);
  return {
    providers: providers.map((p): Provider => ({ id: PREFIX.provider + p.id, name: p.name })),
    courses: courses.map(toCourse),
    claims: claims.map(toClaim),
  };
}
