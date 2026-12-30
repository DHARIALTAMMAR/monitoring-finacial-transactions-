"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { CourseName } from "@/components/courses/CourseName";
import { AgeBadge } from "@/components/transactions/AgeBadge";
import { DocumentsCard } from "@/components/transactions/DocumentsCard";
import { DueBadge } from "@/components/transactions/DueBadge";
import { EmployeeName } from "@/components/transactions/EmployeeName";
import { HistoryList } from "@/components/transactions/HistoryList";
import { MissingTransaction } from "@/components/transactions/MissingTransaction";
import { StageActions } from "@/components/transactions/StageActions";
import { StageTrack } from "@/components/transactions/StageTrack";
import { StatusBadge } from "@/components/transactions/StatusBadge";
import { BackLink } from "@/components/ui/BackLink";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { DateText } from "@/components/ui/DateText";
import { Facts } from "@/components/ui/Facts";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { deleteTransaction, useIsHead, useTransactions } from "@/lib/store";
import { isApproved, isOpen } from "@/lib/transactions";

export function DetailScreen({ id }: { id: string }) {
  const { t, formatMoney } = useI18n();
  const router = useRouter();
  const isHead = useIsHead();
  const all = useTransactions();
  if (!all) return <Loading />;
  const tx = all.find((item) => item.id === id);
  if (!tx) return <MissingTransaction />;

  const facts: [string, React.ReactNode][] = [
    [t.field.id, <bdi key="id">{tx.id}</bdi>],
    [t.field.course, tx.courseId ? <Link key="course" href={`/courses/${tx.courseId}`}><CourseName id={tx.courseId} /></Link> : "—"],
    [t.field.employee, <EmployeeName key="employee" id={tx.employeeId} />],
    [t.field.receivedDate, <DateText key="received" iso={tx.receivedDate} />],
    [t.field.dueDate, <DateText key="due" iso={tx.dueDate} />],
    [t.field.amount, formatMoney(tx.amount)],
    [t.field.type, t.type[tx.type]],
    [t.field.department, t.dept[tx.department]],
    [t.field.priority, t.priority[tx.priority]],
  ];

  function remove() {
    router.replace("/transactions");
    deleteTransaction(id);
  }

  return (
    <>
      <BackLink href="/transactions">{t.detail.back}</BackLink>
      <PageHeader title={tx.title}>
        <ButtonLink href={`/transactions/${id}/edit`}>{t.detail.edit}</ButtonLink>
        {(isHead || !isApproved(tx)) && <ConfirmButton label={t.detail.remove} question={t.detail.removeAsk} onConfirm={remove} />}
      </PageHeader>
      <div className="badges"><StatusBadge status={tx.status} />{isOpen(tx) && <AgeBadge dueDate={tx.dueDate} />}<DueBadge transaction={tx} /></div>
      <Card title={t.detail.progress}>
        <StageTrack status={tx.status} />
        {tx.status === "hold" && <p className="hold-note">{t.detail.holdNote}</p>}
        <StageActions transaction={tx} />
      </Card>
      <DocumentsCard transaction={tx} />
      <div className="two-up">
        <Card title={t.detail.info}>
          <Facts items={facts}>
            <div className="field-wide"><dt>{t.field.notes}</dt><dd className="notes" dir="auto">{tx.notes || t.detail.noNotes}</dd></div>
          </Facts>
        </Card>
        <Card title={t.detail.history}><HistoryList history={tx.history} /></Card>
      </div>
    </>
  );
}
