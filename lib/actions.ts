"use server";

import { fileProblem } from "./files";
import { PREFIX } from "./server/data";
import { BUCKET, database, unwrap } from "./server/supabase";
import { DOCUMENTS, ROLES, type CourseInput, type DocumentKind, type Role, type Status, type TransactionInput } from "./types";

// The database checks amounts, dates and list values itself and refuses what is wrong.
// database() refuses anyone who is not signed in.

/** FC-1001 to 1001. */
function rowId(kind: keyof typeof PREFIX, id: string) {
  const digits = String(id).startsWith(PREFIX[kind]) ? id.slice(PREFIX[kind].length) : "";
  if (!/^\d+$/.test(digits)) throw new Error(`Bad ${kind} id`);
  return Number(digits);
}

async function insert(kind: keyof typeof PREFIX, table: string, row: object) {
  const { id } = unwrap(await (await database()).from(table).insert(row).select("id").single());
  return PREFIX[kind] + id;
}

/** Fails when the row is no longer there, for example after a colleague deleted it. */
async function update(kind: keyof typeof PREFIX, table: string, id: string, row: object) {
  unwrap(await (await database()).from(table).update(row).eq("id", rowId(kind, id)).select("id").single());
  return id;
}

async function remove(kind: keyof typeof PREFIX, table: string, id: string) {
  unwrap(await (await database()).from(table).delete().eq("id", rowId(kind, id)).select("id"));
  return id;
}

/* Accounts */

/** The database refuses anyone but the head of department. */
export async function changeRole(id: string, role: Role) {
  if (!ROLES.includes(role)) throw new Error("Bad role");
  const { error } = await (await database()).rpc("set_account_role", { account: id, new_role: role });
  if (error) throw new Error(error.message);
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
  const files = unwrap(await (await database()).from("claim_documents").select("file_path").eq("claim_id", rowId("claim", id)));
  await remove("claim", "claims", id);
  await discardFiles(files.map((f) => f.file_path));
  return id;
}

/* Documents */

/** A file left behind only wastes space, so a failed clean-up does not fail the action. */
async function discardFiles(paths: string[]) {
  const real = paths.filter((path) => !path.startsWith("demo/"));
  if (real.length === 0) return;
  const { error } = await (await database()).storage.from(BUCKET).remove(real);
  if (error) console.error("Files left in storage:", error.message);
}

const EXTENSION: Record<string, string> = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png" };

/**
 * Gives the browser a link to send one file straight to storage, because the
 * host accepts far smaller requests than the largest document.
 */
export async function prepareUpload(claimId: string, file: { type: string; size: number }) {
  if (fileProblem(file)) throw new Error("File refused");
  const path = `claims/${rowId("claim", claimId)}/${crypto.randomUUID()}.${EXTENSION[file.type]}`;
  const { signedUrl } = unwrap(await (await database()).storage.from(BUCKET).createSignedUploadUrl(path));
  return { path, url: signedUrl };
}

/** Adds an uploaded file to its claim. */
export async function attachDocument(claimId: string, kind: DocumentKind, name: string, path: string) {
  const claim = rowId("claim", claimId);
  if (!DOCUMENTS.includes(kind) || !new RegExp(`^claims/${claim}/[0-9a-f-]{36}\\.(pdf|jpg|png)$`).test(path)) throw new Error("File refused");
  const db = await database();
  unwrap(await db.storage.from(BUCKET).info(path));
  const { error } = await db.from("claim_documents").insert({ claim_id: claim, kind, file_name: name, file_path: path });
  if (error) {
    await discardFiles([path]);
    throw new Error(error.message);
  }
  return claimId;
}

export async function removeDocument(id: string) {
  const removed = unwrap(await (await database()).from("claim_documents").delete().eq("id", Number(id)).select("file_path"));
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
