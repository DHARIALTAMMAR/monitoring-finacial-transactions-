"use client";

import { useRef, useState } from "react";

// Twelve digits in a row, in Western or Arabic numerals.
const CIVIL_ID = /[\d٠-٩]{12}/;
export const hasCivilId = (text: string) => CIVIL_ID.test(text);

type Errors<V> = Partial<Record<keyof V, string>>;

/** Form values as text; errors appear after the first try to save. */
export function useForm<V extends Record<string, string>>(initial: () => V, validate: (values: V) => Errors<V>) {
  const [values, setValues] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  // The button is disabled a moment too late for a fast double click; this is not.
  const saving = useRef(false);
  const errors: Errors<V> = submitted ? validate(values) : {};
  const set = (key: keyof V) => (value: string) => setValues((v) => ({ ...v, [key]: value }));
  const onSubmit = (save: () => Promise<void>) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving.current) return;
    const form = event.currentTarget;
    setSubmitted(true);
    if (Object.keys(validate(values)).length === 0) {
      saving.current = true;
      setBusy(true);
      await save();
      saving.current = false;
      setBusy(false);
      return;
    }
    requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid]")?.focus());
  };
  return { values, errors, busy, set, onSubmit };
}
