"use client";

import { DateText } from "./DateText";

/** The Hijri date under a date box, once the year typed is a sensible one. */
export function DateHint({ iso }: { iso: string }) {
  if (!/^(19[4-9]|20[0-6])\d-/.test(iso)) return null;
  return <small className="date-hint"><DateText iso={iso} inline /></small>;
}
