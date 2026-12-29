"use server";

import { fileProblem } from "./files";
import { PREFIX } from "./server/data";
import { BUCKET, supabase, unwrap } from "./server/supabase";
import { DOCUMENTS, type CourseInput, type DocumentKind, type Status, type TransactionInput } from "./types";

// The database checks amounts, dates and list values itself and refuses what is wrong.
// When sign-in is added, every action here must first check who is calling.

/** FC-1001 to 1001. */
function rowId(kind: keyof typeof PREFIX, id: string) {
  const digits = String(id).startsWith(PREFIX[kind]) ? id.slice(PREFIX[kind].length) : "";
  if (!/^\d+$/.test(digits)) throw new Error(`Bad ${kind} id`);
  return Number(digits);
}

async function insert(kind: keyof typeof PREFIX, table: string, row: object) {
  const { id } = unwrap(await supabase().from(table).insert(row).select("id").single());
  return PREFIX[kind] + id;
}

/** Fails when the row is no longer there, for example after a colleague deleted it. */
async function update(kind: keyof typeof PREFIX, table: string, id: string, row: object) {
  unwrap(await supabase().from(table).update(row).eq("id", rowId(kind, id)).select("id").single());
  return id;
}

async function remove(kind: keyof typeof PREFIX, table: string, id: string) {
  unwrap(await supabase().from(table).delete().eq("id", rowId(kind, id)).select("id"));
  return id;
}

/* Claims */

const claimRow = (input: TransactionInput) => ({
  course_id: rowId("course", input.courseId), title: input.title, type: input.type, department: input.department,
  amount: input.amount, received_date: input.receivedDate, due_date: input.dueDate, priority: input.priority,
  employee_id: input.employeeId, notes: input.notes || null,
});

export const createClaim = async (input: TransactionInput) => insert("claim", "claims", claimRow(input));
export const editClaim = async (id: string, input: TransactionInput) => update("claim", "claims", id, claimRow(input));
export const moveClaim = async (id: string, status: Status) => update("claim", "claims", id, { status });

export async function removeClaim(id: string) {
  const files = unwrap(await supabase().from("claim_documents").select("file_path").eq("claim_id", rowId("claim", id)));
  await remove("claim", "claims", id);
  await discardFiles(files.map((f) => f.file_path));
  return id;
}

/* Documents */

/** A file left behind only wastes space, so a failed clean-up does not fail the action. */
async function discardFiles(paths: string[]) {
  const real = paths.filter((path) => !path.startsWith("demo/"));
  if (real.length === 0) return;
  const { error } = await supabase().storage.from(BUCKET).remove(real);
  if (error) console.error("Files left in storage:", error.message);
}

const EXTENSION: Record<string, string> = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png" };

export async function attachDocument(claimId: string, kind: DocumentKind, form: FormData) {
  const file = form.get("file");
  if (!(file instanceof File) || fileProblem(file) || !DOCUMENTS.includes(kind)) throw new Error("File refused");
  const claim = rowId("claim", claimId);
  const path = `claims/${claim}/${crypto.randomUUID()}.${EXTENSION[file.type]}`;
  unwrap(await supabase().storage.from(BUCKET).upload(path, file, { contentType: file.type }));
  const { error } = await supabase().from("claim_documents").insert({ claim_id: claim, kind, file_name: file.name, file_path: path });
  if (error) {
    await discardFiles([path]);
    throw new Error(error.message);
  }
  return claimId;
}

export async function removeDocument(id: string) {
  const removed = unwrap(await supabase().from("claim_documents").delete().eq("id", Number(id)).select("file_path"));
  await discardFiles(removed.map((d) => d.file_path));
  return id;
}

/* Courses and training providers */

const courseRow = (input: CourseInput) => ({
  provider_id: rowId("provider", input.providerId), title: input.title, start_date: input.startDate, end_date: input.endDate,
  trainees: input.trainees, cost: input.cost, approved_amount: input.approved,
});

export const createCourse = async (input: CourseInput) => insert("course", "courses", courseRow(input));
export const editCourse = async (id: string, input: CourseInput) => update("course", "courses", id, courseRow(input));
export const removeCourse = async (id: string) => remove("course", "courses", id);

export const createProvider = async (name: string) => insert("provider", "providers", { name });
export const renameProvider = async (id: string, name: string) => update("provider", "providers", id, { name });
export const removeProvider = async (id: string) => remove("provider", "providers", id);
