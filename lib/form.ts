"use client";

import { useState } from "react";

// Twelve digits in a row, in Western or Arabic numerals.
const CIVIL_ID = /[\d٠-٩]{12}/;
export const hasCivilId = (text: string) => CIVIL_ID.test(text);

type Errors<V> = Partial<Record<keyof V, string>>;

/** Form values as text; errors appear after the first try to save. */
export function useForm<V extends Record<string, string>>(initial: () => V, validate: (values: V) => Errors<V>) {
  const [values, setValues] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const errors: Errors<V> = submitted ? validate(values) : {};
  const set = (key: keyof V) => (value: string) => setValues((v) => ({ ...v, [key]: value }));
  const onSubmit = (save: () => void) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitted(true);
    if (Object.keys(validate(values)).length === 0) return save();
    requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid]")?.focus());
  };
  return { values, errors, set, onSubmit };
}
