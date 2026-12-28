import { useSyncExternalStore } from "react";

/**
 * A list kept in this browser. Swap this file for API calls to share the data.
 * `upgrade` brings items saved by an earlier version up to date.
 */
export function createCollection<T>(key: string, initial: () => T[], upgrade: (item: T) => T = (item) => item) {
  let cache: T[] | null = null;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  function read(): T[] {
    if (cache) return cache;
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(saved)) return (cache = saved.map(upgrade));
    } catch {
      // Unreadable storage: fall back to the demo data.
    }
    return (cache = initial());
  }

  function write(next: T[]) {
    cache = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage is full or blocked: changes last until the page closes.
    }
    notify();
  }

  function reset() {
    try {
      localStorage.removeItem(key);
    } catch {
      // Nothing to clear when storage is blocked.
    }
    cache = null;
    notify();
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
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
  const useItems = () => useSyncExternalStore<T[] | null>(subscribe, read, () => null);

  return { read, write, reset, useItems };
}
