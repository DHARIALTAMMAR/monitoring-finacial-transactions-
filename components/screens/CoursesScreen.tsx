"use client";

import { useState } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { Select } from "@/components/ui/Select";
import { budgetOf } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";
import { useCourses, useProviders, useTransactions } from "@/lib/store";

export function CoursesScreen() {
  const { t, lang } = useI18n();
  const courses = useCourses();
  const providers = useProviders();
  const claims = useTransactions();
  const [query, setQuery] = useState("");
  const [provider, setProvider] = useState("");
  if (!courses || !providers || !claims) return <Loading />;

  const words = query.trim().toLowerCase();
  const results = courses
    .filter((c) => (!provider || c.providerId === provider) &&
      [c.id, c.title.ar, c.title.en].some((text) => text.toLowerCase().includes(words)))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  return (
    <>
      <PageHeader title={t.course.title} intro={t.course.intro}>
        <ButtonLink href="/courses/providers">{t.provider.title}</ButtonLink>
        <ButtonLink href="/courses/new" variant="primary"><Icon name="plus" />{t.course.add}</ButtonLink>
      </PageHeader>
      <div className="filters filters-two" role="search">
        <Field label={t.list.search}>
          {(c) => <input {...c} type="search" dir="auto" placeholder={t.course.searchHint} value={query} onChange={(e) => setQuery(e.target.value)} />}
        </Field>
        <Field label={t.field.provider}>
          {(c) => (
            <Select {...c} value={provider} onChange={setProvider}
              options={[["", t.course.allProviders], ...providers.map((p): [string, string] => [p.id, p.name[lang]])]} />
          )}
        </Field>
      </div>
      <p className="sub" role="status">{t.list.count}: {results.length}</p>
      {results.length ? (
        <div className="card-grid course-grid">
          {results.map((course) => <CourseCard key={course.id} course={course} budget={budgetOf([course], claims)} />)}
        </div>
      ) : <EmptyState title={t.course.empty} hint={t.list.emptyHint} />}
    </>
  );
}
