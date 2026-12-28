"use client";

import { useSyncExternalStore } from "react";
import { today } from "./dates";
import { keepCoursesOnly } from "./migrate";
import { seedTransactions } from "./seed";
import type { HistoryEvent, Status, Transaction, TransactionInput } from "./types";

// Data lives in this browser only. Swap this file for API calls to share it.
const KEY = "financial-coordination:transactions:v2";
const OLD_KEY = "financial-coordination:transactions:v1";

let cache: Transaction[] | null = null;
const listeners = new Set<() => void>();

function read(): Transaction[] {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(saved)) return (cache = saved);
    const old = JSON.parse(localStorage.getItem(OLD_KEY) ?? "null");
    if (Array.isArray(old)) {
      cache = keepCoursesOnly(old);
      localStorage.setItem(KEY, JSON.stringify(cache));
      return cache;
    }
  } catch {
    // Unreadable storage: fall back to the demo data.
    if (cache) return cache;
  }
  return (cache = seedTransactions());
}

const notify = () => listeners.forEach((listener) => listener());

function write(next: Transaction[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked: changes last until the page closes.
  }
  notify();
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  cache = null;
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** `null` until the browser has loaded the data. */
export const useTransactions = () => useSyncExternalStore<Transaction[] | null>(subscribe, read, () => null);

const statusEvent = (status: Status, employeeId: string): HistoryEvent => ({
  date: today(), kind: "status", status, employeeId,
});

const toFields = ({ title, notes, ...rest }: TransactionInput) => ({
  ...rest,
  title: { ar: title, en: title },
  notes: { ar: notes, en: notes },
});

export function addTransaction(input: TransactionInput): string {
  const all = read();
  const last = all.reduce((max, t) => Math.max(max, Number(t.id.slice(3)) || 0), 1000);
  const id = `FC-${last + 1}`;
  const event = { ...statusEvent("received", input.employeeId), date: input.receivedDate };
  write([{ id, ...toFields(input), status: "received", history: [event] }, ...all]);
  return id;
}

export function updateTransaction(id: string, input: TransactionInput) {
  write(read().map((t) => {
    if (t.id !== id) return t;
    const next = { ...t, ...toFields(input) };
    // Keep the other language's text when this field was not touched.
    if (Object.values(t.title).includes(input.title)) next.title = t.title;
    if (Object.values(t.notes).includes(input.notes)) next.notes = t.notes;
    // The log opens with the date received, so a corrected date shows there too.
    next.history = t.history.map((event, i) => (i === 0 ? { ...event, date: input.receivedDate } : event));
    if (t.employeeId !== input.employeeId) {
      next.history = [...next.history, { ...statusEvent(t.status, input.employeeId), kind: "assign" }];
    }
    return next;
  }));
}

export function setStatus(id: string, status: Status) {
  write(read().map((t) =>
    t.id === id ? { ...t, status, history: [...t.history, statusEvent(status, t.employeeId)] } : t,
  ));
}

export const deleteTransaction = (id: string) => write(read().filter((t) => t.id !== id));

export function resetDemo() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(OLD_KEY);
  } catch {
    // Nothing to clear when storage is blocked.
  }
  cache = seedTransactions();
  notify();
}
