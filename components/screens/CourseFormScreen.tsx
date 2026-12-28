"use client";

import { CourseForm } from "@/components/courses/CourseForm";
import { MissingCourse } from "@/components/courses/MissingCourse";
import { BackLink } from "@/components/ui/BackLink";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useCourses, useProviders } from "@/lib/store";

/** Records a new course, or edits an existing one when given an id. */
export function CourseFormScreen({ id }: { id?: string }) {
  const { t } = useI18n();
  const courses = useCourses();
  const providers = useProviders();
  if (!courses || !providers) return <Loading />;
  const course = id ? courses.find((c) => c.id === id) : undefined;
  if (id && !course) return <MissingCourse />;
  return (
    <>
      <BackLink href="/courses">{t.course.back}</BackLink>
      <PageHeader title={id ? t.course.editTitle : t.course.newTitle} intro={t.form.simpleIntro} />
      {providers.length ? <CourseForm course={course} providers={providers} /> : (
        <EmptyState title={t.course.noProvider}><ButtonLink href="/courses/providers">{t.provider.title}</ButtonLink></EmptyState>
      )}
    </>
  );
}
