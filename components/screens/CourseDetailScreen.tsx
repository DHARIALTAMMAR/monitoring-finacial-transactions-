"use client";

import { useRouter } from "next/navigation";
import { BudgetFigures } from "@/components/courses/BudgetFigures";
import { MissingCourse } from "@/components/courses/MissingCourse";
import { ProviderName } from "@/components/courses/ProviderName";
import { TransactionList } from "@/components/transactions/TransactionList";
import { BackLink } from "@/components/ui/BackLink";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { DateText } from "@/components/ui/DateText";
import { EmptyState } from "@/components/ui/EmptyState";
import { Facts } from "@/components/ui/Facts";
import { Icon } from "@/components/ui/Icon";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { budgetOf } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";
import { deleteCourse, useCourses, useIsHead, useTransactions } from "@/lib/store";
import { byDueDate } from "@/lib/transactions";

export function CourseDetailScreen({ id }: { id: string }) {
  const { t, formatMoney } = useI18n();
  const router = useRouter();
  const isHead = useIsHead();
  const courses = useCourses();
  const all = useTransactions();
  if (!courses || !all) return <Loading />;
  const course = courses.find((c) => c.id === id);
  if (!course) return <MissingCourse />;
  const claims = all.filter((tx) => tx.courseId === id).sort(byDueDate);

  function remove() {
    router.replace("/courses");
    deleteCourse(id);
  }

  return (
    <>
      <BackLink href="/courses">{t.course.back}</BackLink>
      <PageHeader title={course.title}>
        <ButtonLink href={`/courses/${id}/edit`}>{t.detail.edit}</ButtonLink>
        {isHead && claims.length === 0 && <ConfirmButton label={t.detail.remove} question={t.course.removeAsk} onConfirm={remove} />}
      </PageHeader>
      <div className="two-up">
        <Card title={t.budget.title}><BudgetFigures budget={budgetOf([course], claims)} /></Card>
        <Card title={t.course.info}>
          <Facts items={[
            [t.field.id, <bdi key="id">{course.id}</bdi>],
            [t.field.provider, <ProviderName key="provider" id={course.providerId} />],
            [t.course.start, <DateText key="start" iso={course.startDate} />],
            [t.course.end, <DateText key="end" iso={course.endDate} />],
            [t.course.trainees, course.trainees],
            [t.course.cost, formatMoney(course.cost)],
          ]} />
        </Card>
      </div>
      <PageHeader title={t.course.claims} small>
        <ButtonLink href={`/transactions/new?course=${id}`} variant="primary"><Icon name="plus" />{t.course.addClaim}</ButtonLink>
      </PageHeader>
      {claims.length ? <TransactionList transactions={claims} /> : <EmptyState title={t.course.noClaims} />}
      {isHead && claims.length > 0 && <p className="sub">{t.course.inUse}</p>}
    </>
  );
}
