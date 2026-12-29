"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { EMPLOYEES } from "@/lib/employees";
import { useTransactions } from "@/lib/store";
import { isOpen, isOverdue } from "@/lib/transactions";

export function TeamScreen() {
  const { t, lang } = useI18n();
  const all = useTransactions();
  if (!all) return <Loading />;
  return (
    <>
      <PageHeader title={t.team.title} intro={t.team.intro} />
      <div className="card-grid">
        {EMPLOYEES.map((employee) => {
          const mine = all.filter((tx) => tx.employeeId === employee.id);
          const open = mine.filter(isOpen).length;
          const late = mine.filter(isOverdue).length;
          return (
            <Card key={employee.id} title={employee.name[lang]}>
              <p className="sub">{employee.role[lang]}</p>
              <dl className="team-counts">
                <div><dt>{t.team.open}</dt><dd>{open}</dd></div>
                <div className={late ? "is-late" : undefined}><dt>{t.team.overdue}</dt><dd>{late}</dd></div>
                <div><dt>{t.team.completed}</dt><dd>{mine.length - open}</dd></div>
              </dl>
              <Link href={`/transactions?employee=${employee.id}`}>{t.team.view}</Link>
            </Card>
          );
        })}
      </div>
    </>
  );
}
