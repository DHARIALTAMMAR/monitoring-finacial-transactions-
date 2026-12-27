"use client";

import Link from "next/link";
import { StageActions } from "@/components/transactions/StageActions";
import { TransactionCard } from "@/components/transactions/TransactionCard";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";
import { byDueDate } from "@/lib/transactions";
import { STATUSES } from "@/lib/types";

const PER_STAGE = 5;

export function WorkflowScreen() {
  const { t } = useI18n();
  const all = useTransactions();
  if (!all) return <Loading />;
  return (
    <>
      <PageHeader title={t.workflow.title} intro={t.workflow.intro} />
      <div className="board">
        {STATUSES.map((status) => {
          const items = all.filter((tx) => tx.status === status).sort(byDueDate);
          return (
            <Card key={status} title={t.status[status]} className="board-stage" aside={<b className="count">{items.length}</b>}>
              {items.slice(0, PER_STAGE).map((tx) => (
                <TransactionCard key={tx.id} transaction={tx} showStatus={false}>
                  <StageActions transaction={tx} compact />
                </TransactionCard>
              ))}
              {items.length === 0 && <p className="sub">{t.workflow.empty}</p>}
              {items.length > PER_STAGE && <Link href={`/transactions?show=${status}`}>{t.workflow.more}</Link>}
            </Card>
          );
        })}
      </div>
    </>
  );
}
