"use client";

import { useState } from "react";
import { TransactionFilters, type Filters } from "@/components/transactions/TransactionFilters";
import { TransactionList } from "@/components/transactions/TransactionList";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";
import { byDueDate, isDueSoon, isOpen, isOverdue, lacksDocuments } from "@/lib/transactions";
import type { Transaction } from "@/lib/types";

const GROUPS: Record<string, (t: Transaction) => boolean> = { open: isOpen, overdue: isOverdue, soon: isDueSoon, missing: lacksDocuments };

const SORTS: Record<string, (a: Transaction, b: Transaction) => number> = {
  // Closed work goes last: its due date no longer matters.
  due: (a, b) => Number(isOpen(b)) - Number(isOpen(a)) || byDueDate(a, b),
  new: (a, b) => b.receivedDate.localeCompare(a.receivedDate),
  amount: (a, b) => b.amount - a.amount,
};

function applyFilters(all: Transaction[], { query, show, employee, sort }: Filters) {
  const words = query.trim().toLowerCase();
  const matches = (tx: Transaction) =>
    (!show || (GROUPS[show]?.(tx) ?? tx.status === show)) &&
    (!employee || tx.employeeId === employee) &&
    (!words || [tx.id, tx.title.ar, tx.title.en].some((text) => text.toLowerCase().includes(words)));
  return all.filter(matches).sort(SORTS[sort]);
}

export function TransactionsScreen({ show, employee }: { show: string; employee: string }) {
  const { t } = useI18n();
  const all = useTransactions();
  const [filters, setFilters] = useState<Filters>({ query: "", show, employee, sort: "due" });
  const change = (next: Partial<Filters>) => setFilters((f) => ({ ...f, ...next }));
  const results = all && applyFilters(all, filters);

  return (
    <>
      <PageHeader title={t.list.title} intro={t.list.intro}>
        <ButtonLink href="/workflow">{t.nav.workflow}</ButtonLink>
        <ButtonLink href="/transactions/new" variant="primary"><Icon name="plus" />{t.list.add}</ButtonLink>
      </PageHeader>
      <TransactionFilters filters={filters} onChange={change} />
      {!results ? <Loading /> : (
        <>
          <p className="sub" role="status">{t.list.count}: {results.length}</p>
          {results.length ? <TransactionList transactions={results} /> : (
            <EmptyState title={t.list.empty} hint={t.list.emptyHint}>
              <Button onClick={() => change({ query: "", show: "", employee: "" })}>{t.list.clear}</Button>
            </EmptyState>
          )}
        </>
      )}
    </>
  );
}
