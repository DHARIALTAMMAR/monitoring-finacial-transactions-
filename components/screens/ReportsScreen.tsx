"use client";

import { useState } from "react";
import { BudgetFigures } from "@/components/courses/BudgetFigures";
import { CourseName } from "@/components/courses/CourseName";
import { ProviderName } from "@/components/courses/ProviderName";
import { BarList } from "@/components/dashboard/BarList";
import { ExportButtons } from "@/components/reports/ExportButtons";
import { ReportFilters, type ReportRange } from "@/components/reports/ReportFilters";
import { ReportTable } from "@/components/reports/ReportTable";
import { EmployeeName } from "@/components/transactions/EmployeeName";
import { Card } from "@/components/ui/Card";
import { DateText } from "@/components/ui/DateText";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { budgetOf, sumAmounts } from "@/lib/budget";
import { today } from "@/lib/dates";
import { exportExcel } from "@/lib/excel";
import { useI18n } from "@/lib/i18n";
import { useCourses, useProviders, useTransactions } from "@/lib/store";
import { isOpen } from "@/lib/transactions";
import { TYPES } from "@/lib/types";

export function ReportsScreen() {
  const { t, lang, formatMoney, formatHijri, formatHijriBackup } = useI18n();
  const allCourses = useCourses();
  const providers = useProviders();
  const all = useTransactions();
  const [range, setRange] = useState<ReportRange>({ provider: "", from: "", to: "" });
  if (!allCourses || !providers || !all) return <Loading />;

  const courses = allCourses
    .filter((c) => (!range.provider || c.providerId === range.provider) &&
      (!range.from || c.startDate >= range.from) && (!range.to || c.startDate <= range.to))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const ids = new Set(courses.map((c) => c.id));
  const claims = all.filter((tx) => ids.has(tx.courseId)).sort((a, b) => a.receivedDate.localeCompare(b.receivedDate));
  const paid = claims.filter((tx) => !isOpen(tx));
  const total = budgetOf(courses, claims);
  const amounts = ({ approved, spent, pending, remaining }: typeof total) => [approved, spent, pending, remaining].map(formatMoney);
  const amountColumns = [t.budget.approved, t.budget.spent, t.budget.pending, t.budget.remaining].map((label) => ({ label, number: true }));

  return (
    <>
      <PageHeader title={t.report.title} intro={t.report.intro}>
        <ExportButtons onExcel={() => exportExcel({ t, lang, courses, providers, claims, hijriText: formatHijri, hijriBackup: formatHijriBackup })} />
      </PageHeader>
      <p className="sub screen-only">{t.report.pdfHint}</p>
      <div className="print-only print-head">
        <p>{t.administration} · {t.department}</p>
        <p>{t.report.date}: <DateText iso={today()} inline /></p>
        <p>{t.demoNote}</p>
      </div>
      <ReportFilters range={range} providers={providers} onChange={(change) => setRange((r) => ({ ...r, ...change }))} />
      {courses.length === 0 ? <EmptyState title={t.report.empty} /> : (
        <>
          <Card title={t.report.summary}><BudgetFigures budget={total} /></Card>
          <div className="two-up">
            <Card title={t.report.byProvider}>
              <BarList bars={providers.map((p) => {
                const spent = budgetOf(courses.filter((c) => c.providerId === p.id), claims).spent;
                return { key: p.id, label: p.name[lang], value: spent, text: formatMoney(spent) };
              })} />
            </Card>
            <Card title={t.report.byType}>
              <BarList bars={TYPES.map((type) => {
                const spent = sumAmounts(paid.filter((tx) => tx.type === type));
                return { key: type, label: t.type[type], value: spent, text: formatMoney(spent) };
              })} />
            </Card>
          </div>
          <Card title={t.report.courses}>
            <ReportTable label={t.report.courses}
              columns={[{ label: t.course.name }, { label: t.field.provider }, { label: t.course.start }, { label: t.course.trainees, number: true }, ...amountColumns]}
              rows={courses.map((c) => ({
                key: c.id,
                cells: [c.title[lang], <ProviderName key="p" id={c.providerId} />, <DateText key="d" iso={c.startDate} />, c.trainees, ...amounts(budgetOf([c], claims))],
              }))}
              total={[t.report.total, "", "", courses.reduce((n, c) => n + c.trainees, 0), ...amounts(total)]} />
          </Card>
          <Card title={t.report.claims}>
            <ReportTable label={t.report.claims}
              columns={[{ label: t.field.id }, { label: t.field.title }, { label: t.field.course }, { label: t.field.status }, { label: t.field.employee }, { label: t.field.receivedDate }, { label: t.field.amount, number: true }]}
              rows={claims.map((tx) => ({
                key: tx.id,
                cells: [<bdi key="id">{tx.id}</bdi>, tx.title[lang], <CourseName key="c" id={tx.courseId} />, t.status[tx.status], <EmployeeName key="e" id={tx.employeeId} />, <DateText key="d" iso={tx.receivedDate} />, formatMoney(tx.amount)],
              }))}
              total={[t.report.total, "", "", "", "", "", formatMoney(sumAmounts(claims))]} />
          </Card>
        </>
      )}
    </>
  );
}
