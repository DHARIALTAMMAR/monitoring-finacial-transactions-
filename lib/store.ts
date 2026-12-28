"use client";

import { createCollection } from "./collection";
import { today } from "./dates";
import { removeAllFiles, removeFile } from "./files";
import { OLD_KEYS, reassign, savedByEarlierVersions } from "./migrate";
import { seedCourses, seedProviders, seedTransactions } from "./seed";
import type { Attachment, Course, CourseInput, HistoryEvent, Localized, Provider, Status, Transaction, TransactionInput } from "./types";

const transactions = createCollection<Transaction>("financial-coordination:claims:v3", () => {
  const own = savedByEarlierVersions().map(reassign);
  const taken = new Set(own.map((t) => t.id));
  return [...own, ...seedTransactions().filter((t) => !taken.has(t.id))];
}, reassign);
const courses = createCollection<Course>("financial-coordination:courses:v1", seedCourses);
const providers = createCollection<Provider>("financial-coordination:providers:v1", seedProviders);

export const useTransactions = transactions.useItems;
export const useCourses = courses.useItems;
export const useProviders = providers.useItems;

const both = (text: string): Localized => ({ ar: text, en: text });
/** Keeps the other language's text when the field was not touched. */
const retitle = (old: Localized, text: string) => (Object.values(old).includes(text) ? old : both(text));

function nextId(prefix: string, items: { id: string }[], start: number) {
  const last = items.reduce((max, { id }) => Math.max(max, Number(id.slice(prefix.length)) || 0), start);
  return `${prefix}${last + 1}`;
}

/* Claims */

const statusEvent = (status: Status, employeeId: string): HistoryEvent => ({
  date: today(), kind: "status", status, employeeId,
});

const change = (id: string, edit: (t: Transaction) => Transaction) =>
  transactions.write(transactions.read().map((t) => (t.id === id ? edit(t) : t)));

export function addTransaction(input: TransactionInput): string {
  const all = transactions.read();
  const id = nextId("FC-", all, 1000);
  const event = { ...statusEvent("received", input.employeeId), date: input.receivedDate };
  transactions.write([
    { ...input, id, title: both(input.title), notes: both(input.notes), status: "received", history: [event], attachments: [] },
    ...all,
  ]);
  return id;
}

export function updateTransaction(id: string, input: TransactionInput) {
  change(id, (t) => {
    // The log opens with the date received, so a corrected date shows there too.
    const history = t.history.map((event, i) => (i === 0 ? { ...event, date: input.receivedDate } : event));
    if (t.employeeId !== input.employeeId) history.push({ ...statusEvent(t.status, input.employeeId), kind: "assign" });
    return { ...t, ...input, title: retitle(t.title, input.title), notes: retitle(t.notes, input.notes), history };
  });
}

export const setStatus = (id: string, status: Status) =>
  change(id, (t) => ({ ...t, status, history: [...t.history, statusEvent(status, t.employeeId)] }));

export const addAttachment = (id: string, attachment: Attachment) =>
  change(id, (t) => ({ ...t, attachments: [...t.attachments, attachment] }));

// A file left behind only wastes space, so a failed clean-up is not worth reporting.
const discard = ({ id }: Attachment) => void removeFile(id).catch(() => {});

export function deleteAttachment(id: string, attachment: Attachment) {
  change(id, (t) => ({ ...t, attachments: t.attachments.filter((a) => a.id !== attachment.id) }));
  discard(attachment);
}

export function deleteTransaction(id: string) {
  const all = transactions.read();
  transactions.write(all.filter((t) => t.id !== id));
  all.find((t) => t.id === id)?.attachments.forEach(discard);
}

/* Courses and training providers */

export function addCourse(input: CourseInput): string {
  const all = courses.read();
  const id = nextId("CR-", all, 100);
  courses.write([{ ...input, id, title: both(input.title) }, ...all]);
  return id;
}

export const updateCourse = (id: string, input: CourseInput) =>
  courses.write(courses.read().map((c) => (c.id === id ? { ...c, ...input, title: retitle(c.title, input.title) } : c)));

export const deleteCourse = (id: string) => courses.write(courses.read().filter((c) => c.id !== id));

export function saveProvider(name: string, id?: string) {
  const all = providers.read();
  if (id) providers.write(all.map((p) => (p.id === id ? { ...p, name: retitle(p.name, name) } : p)));
  else providers.write([...all, { id: nextId("TP-", all, 0), name: both(name) }]);
}

export const deleteProvider = (id: string) => providers.write(providers.read().filter((p) => p.id !== id));

export function resetDemo() {
  try {
    OLD_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Nothing to clear when storage is blocked.
  }
  void removeAllFiles().catch(() => {});
  providers.reset();
  courses.reset();
  transactions.reset();
}
