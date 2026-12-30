"use client";

import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { addDays, today } from "@/lib/dates";
import type { Dictionary } from "@/lib/dictionary";
import { hasCivilId, useForm } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/employees";
import { addTransaction, updateTransaction, useIsHead } from "@/lib/store";
import { isApproved, isOpen } from "@/lib/transactions";
import { DEPARTMENTS, PRIORITIES, TYPES } from "@/lib/types";
import type { Course, Department, Priority, Transaction, TransactionType } from "@/lib/types";
import { CourseAllowance } from "./CourseAllowance";
import { DateSummary } from "./DateSummary";

const DEFAULT_DAYS = 7;

const emptyValues = () => ({
  title: "", notes: "", type: "", department: "", amount: "",
  receivedDate: today(), dueDate: addDays(today(), DEFAULT_DAYS), priority: "normal", employeeId: "", courseId: "",
});
type Values = ReturnType<typeof emptyValues>;
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values, msg: Dictionary["form"]): Errors {
  const errors: Errors = {};
  for (const key of ["title", "type", "department", "receivedDate", "dueDate", "employeeId", "courseId"] as const) {
    if (!v[key].trim()) errors[key] = msg.required;
  }
  if (hasCivilId(v.title)) errors.title = msg.civilId;
  if (hasCivilId(v.notes)) errors.notes = msg.civilId;
  if (!(Number(v.amount) > 0)) errors.amount = msg.badAmount;
  if (v.receivedDate > today()) errors.receivedDate = msg.future;
  if (v.dueDate && v.dueDate < v.receivedDate) errors.dueDate = msg.badDue;
  return errors;
}

interface Props {
  transaction?: Transaction;
  courses: Course[];
  /** Chosen in advance when the form is opened from a course. */
  courseId?: string;
}

export function TransactionForm({ transaction, courses, courseId }: Props) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const isHead = useIsHead();
  // The approval was for this amount on this course.
  const locked = Boolean(transaction && isApproved(transaction) && !isHead);
  const { values, errors, busy, set, onSubmit } = useForm<Values>(() =>
    transaction
      ? {
        title: transaction.title, notes: transaction.notes, type: transaction.type, department: transaction.department,
        amount: String(transaction.amount), receivedDate: transaction.receivedDate, dueDate: transaction.dueDate,
        priority: transaction.priority, employeeId: transaction.employeeId, courseId: transaction.courseId,
      }
      : { ...emptyValues(), courseId: courses.some((c) => c.id === courseId) ? courseId ?? "" : "" },
    (v) => validate(v, t.form));

  const choices = (keys: readonly string[], labels: Record<string, string>): [string, string][] => [
    ["", t.form.choose], ...keys.map((key): [string, string] => [key, labels[key]]),
  ];

  async function save() {
    const input = {
      title: values.title.trim(),
      notes: values.notes.trim(),
      amount: Number(values.amount),
      receivedDate: values.receivedDate,
      dueDate: values.dueDate,
      employeeId: values.employeeId,
      courseId: values.courseId,
      type: values.type as TransactionType,
      department: values.department as Department,
      priority: values.priority as Priority,
    };
    const id = await (transaction ? updateTransaction(transaction.id, input) : addTransaction(input));
    if (id) router.push(`/transactions/${id}`);
  }

  return (
    <form className="card form" onSubmit={onSubmit(save)} noValidate>
      <Field label={t.field.title} error={errors.title} wide>
        {(c) => <input {...c} dir="auto" maxLength={120} value={values.title} onChange={(e) => set("title")(e.target.value)} />}
      </Field>
      <Field label={t.field.course} error={errors.courseId} wide>
        {(c) => (
          <Select {...c} disabled={locked} value={values.courseId} onChange={set("courseId")}
            options={[["", t.form.choose], ...courses.map((course): [string, string] => [course.id, `${course.title} (${course.id})`])]} />
        )}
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
      <Field label={t.field.amount} hint={locked ? t.form.approvedAmount : undefined} error={errors.amount}>
        {(c) => <input {...c} disabled={locked} type="number" inputMode="decimal" min="0" step="0.001" value={values.amount} onChange={(e) => set("amount")(e.target.value)} />}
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
      <CourseAllowance courseId={values.courseId} amount={Number(values.amount)} editing={transaction?.id} />
      <div className="actions field-wide">
        <Button type="submit" variant="primary" disabled={busy}>{transaction ? t.form.saveEdit : t.form.save}</Button>
        <ButtonLink href={transaction ? `/transactions/${transaction.id}` : "/transactions"}>{t.form.cancel}</ButtonLink>
      </div>
    </form>
  );
}
