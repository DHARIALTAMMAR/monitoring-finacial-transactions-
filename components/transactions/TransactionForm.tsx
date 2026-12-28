"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { addDays, today } from "@/lib/dates";
import type { Dictionary } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/seed";
import { addTransaction, updateTransaction } from "@/lib/store";
import { isOpen } from "@/lib/transactions";
import { DEPARTMENTS, PRIORITIES, TYPES } from "@/lib/types";
import type { Department, Priority, Transaction, TransactionType } from "@/lib/types";
import { DateSummary } from "./DateSummary";

const DEFAULT_DAYS = 7;

const emptyValues = () => ({
  title: "", notes: "", type: "", department: "", amount: "",
  receivedDate: today(), dueDate: addDays(today(), DEFAULT_DAYS), priority: "normal", employeeId: "",
});
type Values = ReturnType<typeof emptyValues>;
type Errors = Partial<Record<keyof Values, string>>;

// Twelve digits in a row, in Western or Arabic numerals.
const CIVIL_ID = /[\d٠-٩]{12}/;

function validate(v: Values, msg: Dictionary["form"]): Errors {
  const errors: Errors = {};
  for (const key of ["title", "type", "department", "receivedDate", "dueDate", "employeeId"] as const) {
    if (!v[key].trim()) errors[key] = msg.required;
  }
  if (CIVIL_ID.test(v.title)) errors.title = msg.civilId;
  if (CIVIL_ID.test(v.notes)) errors.notes = msg.civilId;
  if (!(Number(v.amount) > 0)) errors.amount = msg.badAmount;
  if (v.receivedDate > today()) errors.receivedDate = msg.future;
  if (v.dueDate && v.dueDate < v.receivedDate) errors.dueDate = msg.badDue;
  return errors;
}

export function TransactionForm({ transaction }: { transaction?: Transaction }) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<Values>(() =>
    transaction
      ? { ...transaction, title: transaction.title[lang], notes: transaction.notes[lang], amount: String(transaction.amount) }
      : emptyValues(),
  );
  const errors = submitted ? validate(values, t.form) : {};
  const set = (key: keyof Values) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  const choices = (keys: readonly string[], labels: Record<string, string>): [string, string][] => [
    ["", t.form.choose], ...keys.map((key): [string, string] => [key, labels[key]]),
  ];

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(values, t.form)).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus());
      return;
    }
    const input = {
      title: values.title.trim(),
      notes: values.notes.trim(),
      amount: Number(values.amount),
      receivedDate: values.receivedDate,
      dueDate: values.dueDate,
      employeeId: values.employeeId,
      type: values.type as TransactionType,
      department: values.department as Department,
      priority: values.priority as Priority,
    };
    if (transaction) updateTransaction(transaction.id, input);
    router.push(`/transactions/${transaction ? transaction.id : addTransaction(input)}`);
  }

  return (
    <form ref={formRef} className="card form" onSubmit={submit} noValidate>
      <Field label={t.field.title} error={errors.title} wide>
        {(c) => <input {...c} dir="auto" maxLength={120} value={values.title} onChange={(e) => set("title")(e.target.value)} />}
      </Field>
      <Field label={t.field.type} error={errors.type}>
        {(c) => <Select {...c} value={values.type} onChange={set("type")} options={choices(TYPES, t.type)} />}
      </Field>
      <Field label={t.field.department} error={errors.department}>
        {(c) => <Select {...c} value={values.department} onChange={set("department")} options={choices(DEPARTMENTS, t.dept)} />}
      </Field>
      <Field label={t.field.receivedDate} error={errors.receivedDate}>
        {(c) => <input {...c} type="date" max={today()} value={values.receivedDate} onChange={(e) => set("receivedDate")(e.target.value)} />}
      </Field>
      <Field label={t.field.dueDate} error={errors.dueDate}>
        {(c) => <input {...c} type="date" min={values.receivedDate} value={values.dueDate} onChange={(e) => set("dueDate")(e.target.value)} />}
      </Field>
      <DateSummary receivedDate={values.receivedDate} dueDate={values.dueDate} closed={transaction && !isOpen(transaction)} />
      <Field label={t.field.amount} error={errors.amount}>
        {(c) => <input {...c} type="number" inputMode="decimal" min="0" step="0.001" value={values.amount} onChange={(e) => set("amount")(e.target.value)} />}
      </Field>
      <Field label={t.field.employee} error={errors.employeeId}>
        {(c) => (
          <Select {...c} value={values.employeeId} onChange={set("employeeId")}
            options={[["", t.form.choose], ...EMPLOYEES.map((e): [string, string] => [e.id, e.name[lang]])]} />
        )}
      </Field>
      <Field label={t.field.priority}>
        {(c) => <Select {...c} value={values.priority} onChange={set("priority")} options={PRIORITIES.map((p) => [p, t.priority[p]])} />}
      </Field>
      <Field label={t.field.notes} hint={t.form.optional} error={errors.notes} wide>
        {(c) => <textarea {...c} dir="auto" rows={3} maxLength={500} value={values.notes} onChange={(e) => set("notes")(e.target.value)} />}
      </Field>
      <div className="actions field-wide">
        <Button type="submit" variant="primary">{transaction ? t.form.saveEdit : t.form.save}</Button>
        <ButtonLink href={transaction ? `/transactions/${transaction.id}` : "/transactions"}>{t.form.cancel}</ButtonLink>
      </div>
    </form>
  );
}
