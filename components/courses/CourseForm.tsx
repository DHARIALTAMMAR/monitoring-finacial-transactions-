"use client";

import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DateHint } from "@/components/ui/DateHint";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { today } from "@/lib/dates";
import type { Dictionary } from "@/lib/dictionary";
import { hasCivilId, useForm } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { addCourse, updateCourse } from "@/lib/store";
import type { Course, Provider } from "@/lib/types";

type Values = Record<"title" | "providerId" | "startDate" | "endDate" | "trainees" | "cost" | "approved", string>;

function validate(v: Values, t: Dictionary) {
  const errors: Partial<Values> = {};
  for (const key of ["title", "providerId", "startDate", "endDate"] as const) {
    if (!v[key].trim()) errors[key] = t.form.required;
  }
  if (hasCivilId(v.title)) errors.title = t.form.civilId;
  if (v.endDate && v.endDate < v.startDate) errors.endDate = t.course.badEnd;
  if (!(Number.isInteger(Number(v.trainees)) && Number(v.trainees) > 0)) errors.trainees = t.course.badTrainees;
  for (const key of ["cost", "approved"] as const) if (!(Number(v[key]) > 0)) errors[key] = t.form.badAmount;
  return errors;
}

export function CourseForm({ course, providers }: { course?: Course; providers: Provider[] }) {
  const { t } = useI18n();
  const router = useRouter();
  const { values, errors, busy, set, onSubmit } = useForm<Values>(() => ({
    title: course?.title ?? "",
    providerId: course?.providerId ?? "",
    startDate: course?.startDate ?? today(),
    endDate: course?.endDate ?? today(),
    trainees: course ? String(course.trainees) : "",
    cost: course ? String(course.cost) : "",
    approved: course ? String(course.approved) : "",
  }), (v) => validate(v, t));

  async function save() {
    const input = {
      title: values.title.trim(), providerId: values.providerId, startDate: values.startDate, endDate: values.endDate,
      trainees: Number(values.trainees), cost: Number(values.cost), approved: Number(values.approved),
    };
    const id = await (course ? updateCourse(course.id, input) : addCourse(input));
    if (id) router.push(`/courses/${id}`);
  }

  const number = (key: "trainees" | "cost" | "approved", label: string, step: string) => (
    <Field label={label} error={errors[key]}>
      {(c) => <input {...c} type="number" inputMode="decimal" min="0" step={step} value={values[key]} onChange={(e) => set(key)(e.target.value)} />}
    </Field>
  );
  const date = (key: "startDate" | "endDate", label: string) => (
    <Field label={label} error={errors[key]} after={<DateHint iso={values[key]} />}>
      {(c) => <input {...c} type="date" value={values[key]} onChange={(e) => set(key)(e.target.value)} />}
    </Field>
  );

  return (
    <form className="card form" onSubmit={onSubmit(save)} noValidate>
      <Field label={t.course.name} error={errors.title} wide>
        {(c) => <input {...c} dir="auto" maxLength={120} value={values.title} onChange={(e) => set("title")(e.target.value)} />}
      </Field>
      <Field label={t.field.provider} error={errors.providerId}>
        {(c) => (
          <Select {...c} value={values.providerId} onChange={set("providerId")}
            options={[["", t.form.choose], ...providers.map((p): [string, string] => [p.id, p.name])]} />
        )}
      </Field>
      {number("trainees", t.course.trainees, "1")}
      {date("startDate", t.course.start)}
      {date("endDate", t.course.end)}
      {number("cost", t.course.cost, "0.001")}
      {number("approved", t.course.approved, "0.001")}
      <div className="actions field-wide">
        <Button type="submit" variant="primary" disabled={busy}>{course ? t.form.saveEdit : t.course.save}</Button>
        <ButtonLink href={course ? `/courses/${course.id}` : "/courses"}>{t.form.cancel}</ButtonLink>
      </div>
    </form>
  );
}
