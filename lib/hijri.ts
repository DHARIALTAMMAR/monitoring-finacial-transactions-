import { useEffect, useSyncExternalStore } from "react";
import type { Localized } from "./types";

export interface HijriDate {
  day: number;
  month: Localized;
  year: number;
}
export type HijriMonth = Record<string, HijriDate>;

interface Entry {
  loading?: Promise<void>;
  days?: HijriMonth;
  failedAt?: number;
}

const RETRY_AFTER = 60_000;
const months = new Map<string, Entry>();
const listeners = new Set<() => void>();

function store(key: string, entry: Entry) {
  months.set(key, entry);
  listeners.forEach((listener) => listener());
}

/** Each month is fetched once, however many dates on the page need it. */
function load(key: string): Promise<void> {
  const entry = months.get(key);
  if (entry?.loading) return entry.loading;
  if (entry && !(entry.failedAt && Date.now() - entry.failedAt > RETRY_AFTER)) return Promise.resolve();
  const loading = request(key);
  months.set(key, { loading });
  return loading;
}

async function request(key: string) {
  try {
    const response = await fetch(`/api/hijri/${key.replace("-", "/")}`);
    if (!response.ok) throw new Error(String(response.status));
    store(key, { days: await response.json() });
  } catch {
    store(key, { failedAt: Date.now() });
  }
}

/** The same lookup outside a component, for exports. */
export async function findHijri(iso: string): Promise<HijriDate | undefined> {
  const key = iso.slice(0, 7);
  await load(key);
  return months.get(key)?.days?.[iso];
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** The Hijri date for a YYYY-MM-DD day; `failed` when the calendar cannot be reached. */
export function useHijri(iso: string): { date?: HijriDate; failed: boolean } {
  const key = iso.slice(0, 7);
  const entry = useSyncExternalStore(subscribe, () => months.get(key), () => undefined);
  useEffect(() => void load(key), [key]);
  return { date: entry?.days?.[iso], failed: Boolean(entry?.failedAt) };
}
