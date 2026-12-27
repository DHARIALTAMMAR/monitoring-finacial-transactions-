"use client";

import { MissingTransaction } from "@/components/transactions/MissingTransaction";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { BackLink } from "@/components/ui/BackLink";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";

/** Records a new transaction, or edits an existing one when given an id. */
export function FormScreen({ id }: { id?: string }) {
  const { t } = useI18n();
  const all = useTransactions();
  if (!all) return <Loading />;
  const transaction = id ? all.find((tx) => tx.id === id) : undefined;
  if (id && !transaction) return <MissingTransaction />;
  return (
    <>
      <BackLink href="/transactions">{t.detail.back}</BackLink>
      <PageHeader title={id ? t.form.editTitle : t.form.newTitle} intro={t.form.intro} />
      <TransactionForm transaction={transaction} />
    </>
  );
}
