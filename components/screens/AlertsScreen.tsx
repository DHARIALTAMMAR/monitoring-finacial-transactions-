"use client";

import { AlertList } from "@/components/transactions/AlertList";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";
import { byDueDate, isDueSoon, isOverdue, lacksDocuments } from "@/lib/transactions";

export function AlertsScreen() {
  const { t } = useI18n();
  const all = useTransactions();
  if (!all) return <Loading />;
  const sections = [
    { title: t.alerts.overdue, items: all.filter(isOverdue), empty: t.home.noLate },
    { title: t.alerts.missing, items: all.filter(lacksDocuments), empty: t.alerts.noMissing },
    { title: t.alerts.soon, items: all.filter(isDueSoon), empty: t.alerts.noSoon },
  ];
  return (
    <>
      <PageHeader title={t.alerts.title} intro={t.alerts.intro} />
      {sections.map(({ title, items, empty }) => (
        <Card key={title} title={title} aside={<b className="count">{items.length}</b>}>
          {items.length ? <AlertList transactions={items.sort(byDueDate)} /> : <EmptyState title={empty} />}
        </Card>
      ))}
    </>
  );
}
