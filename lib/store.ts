"use client";

import { useSyncExternalStore } from "react";
import * as actions from "./actions";
import type { AppData, CourseInput, DocumentKind, Status, TransactionInput } from "./types";

/* The browser's copy of the database, read again after every change. */

let data: AppData | null = null;
let problem: "load" | "save" | null = null;
let latest = 0;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

async function load() {
  const turn = ++latest;
  try {
    const response = await fetch("/api/data", { cache: "no-store" });
    if (!response.ok) throw new Error(`Data request answered ${response.status}`);
    const next = (await response.json()) as AppData;
    // A newer request is on its way and will bring newer data.
    if (turn !== latest) return;
    data = next;
    if (problem === "load") problem = null;
  } catch {
    if (turn !== latest) return;
    problem = "load";
  }
  notify();
}

export function refresh() {
  problem = null;
  notify();
  void load();
}

// Colleagues may have changed something while this tab was in the background.
const onVisible = () => { if (document.visibilityState === "visible") void load(); };

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    document.addEventListener("visibilitychange", onVisible);
    void load();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) document.removeEventListener("visibilitychange", onVisible);
  };
}

/** `null` until the data has arrived. */
export const useTransactions = () => useSyncExternalStore(subscribe, () => data?.claims ?? null, () => null);
export const useCourses = () => useSyncExternalStore(subscribe, () => data?.courses ?? null, () => null);
export const useProviders = () => useSyncExternalStore(subscribe, () => data?.providers ?? null, () => null);
export const useProblem = () => useSyncExternalStore(subscribe, () => problem, () => null);

/** Runs a change and reads the data again. Answers with the item's id, or `null` when it was not saved. */
async function save(change: Promise<string>) {
  let id: string | null = null;
  try {
    id = await change;
    problem = null;
  } catch {
    problem = "save";
  }
  await load();
  return id;
}

export const addTransaction = (input: TransactionInput) => save(actions.createClaim(input));
export const updateTransaction = (id: string, input: TransactionInput) => save(actions.editClaim(id, input));
export const setStatus = (id: string, status: Status) => save(actions.moveClaim(id, status));
export const deleteTransaction = (id: string) => save(actions.removeClaim(id));

export function addAttachment(claimId: string, kind: DocumentKind, file: File) {
  const form = new FormData();
  form.set("file", file);
  return save(actions.attachDocument(claimId, kind, form));
}
export const deleteAttachment = (id: string) => save(actions.removeDocument(id));

export const addCourse = (input: CourseInput) => save(actions.createCourse(input));
export const updateCourse = (id: string, input: CourseInput) => save(actions.editCourse(id, input));
export const deleteCourse = (id: string) => save(actions.removeCourse(id));

export const saveProvider = (name: string, id?: string) =>
  save(id ? actions.renameProvider(id, name) : actions.createProvider(name));
export const deleteProvider = (id: string) => save(actions.removeProvider(id));
