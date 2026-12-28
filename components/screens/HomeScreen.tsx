"use client";

import Link from "next/link";
import { BudgetFigures } from "@/components/courses/BudgetFigures";
import { BarList } from "@/components/dashboard/BarList";
import { PrayerTimes } from "@/components/dashboard/PrayerTimes";
import { StatTile } from "@/components/dashboard/StatTile";
import { AlertList } from "@/components/transactions/AlertList";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { budgetOf } from "@/lib/budget";
import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/seed";
import { resetDemo, useCourses, useTransactions } from "@/lib/store";
import { byDueDate, isDueSoon, isOpen, isOverdue, lacksDocuments } from "@/lib/transactions";
import { STATUSES } from "@/lib/types";

export function HomeScreen() {
  const { t, lang } = useI18n();
  const all = useTransactions();
  const courses = useCourses();
  if (!all || !courses) return <Loading />;

  const open = all.filter(isOpen);
  const late = open.filter(isOverdue).sort(byDueDate);

  return (
    <>
      <PageHeader title={t.home.title} intro={t.home.intro}>
        <ButtonLink href="/transactions/new" variant="primary"><Icon name="plus" />{t.list.add}</ButtonLink>
      </PageHeader>
      <PrayerTimes />
      <div className="stats">
        <StatTile label={t.home.overdue} value={late.length} href="/transactions?show=overdue" tone="late" />
        <StatTile label={t.alerts.missing} value={open.filter(lacksDocuments).length} href="/transactions?show=missing" tone="soon" />
        <StatTile label={t.home.soon} value={open.filter(isDueSoon).length} href="/transactions?show=soon" />
        <StatTile label={t.home.open} value={open.length} href="/transactions?show=open" />
      </div>
      <Card title={t.budget.title} aside={<Link href="/courses">{t.nav.courses}</Link>}><BudgetFigures budget={budgetOf(courses, all)} /></Card>
      <Card title={t.home.lateTitle} aside={<Link href="/alerts">{t.home.seeAll}</Link>}>
        {late.length ? <AlertList transactions={late.slice(0, 4)} /> : <EmptyState title={t.home.noLate} />}
      </Card>
      <div className="two-up">
        <Card title={t.home.byStatus}>
          <BarList bars={STATUSES.map((s) => ({
            key: s, label: t.status[s], href: `/transactions?show=${s}`, value: all.filter((tx) => tx.status === s).length,
          }))} />
        </Card>
        <Card title={t.home.byEmployee} aside={
          <span className="legend"><i />{t.home.onTime}<i className="bar-late" />{t.home.overdue}</span>
        }>
          <BarList bars={EMPLOYEES.map((e) => {
            const lateCount = late.filter((tx) => tx.employeeId === e.id).length;
            return {
              key: e.id, label: e.name[lang], href: `/transactions?show=open&employee=${e.id}`, late: lateCount,
              value: open.filter((tx) => tx.employeeId === e.id).length,
              note: lateCount ? `${t.home.overdue}: ${lateCount}` : undefined,
            };
          })} />
        </Card>
      </div>
      <Link href="/team">{t.team.title}: {t.team.intro}</Link>
      <ConfirmButton label={t.home.reset} question={t.home.resetAsk} onConfirm={resetDemo} />
    </>
  );
}
