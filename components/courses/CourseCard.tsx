"use client";

import Link from "next/link";
import { DateText } from "@/components/ui/DateText";
import type { Budget } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";
import type { Course } from "@/lib/types";
import { BudgetFigures } from "./BudgetFigures";
import { ProviderName } from "./ProviderName";

export function CourseCard({ course, budget }: { course: Course; budget: Budget }) {
  const { t, lang } = useI18n();
  return (
    <article className="tx-card">
      <div>
        <Link href={`/courses/${course.id}`} className="row-link">{course.title[lang]}</Link>
        <span className="sub"><bdi>{course.id}</bdi> · <ProviderName id={course.providerId} /></span>
      </div>
      <dl className="tx-facts">
        <div><dt>{t.course.start}</dt><dd><DateText iso={course.startDate} /></dd></div>
        <div><dt>{t.course.trainees}</dt><dd>{course.trainees}</dd></div>
      </dl>
      <BudgetFigures budget={budget} />
    </article>
  );
}
