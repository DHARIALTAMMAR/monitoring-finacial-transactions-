"use client";

import { AccountRow } from "@/components/profile/AccountRow";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useAccounts, useIsHead } from "@/lib/store";

export function AccountsScreen() {
  const { t } = useI18n();
  const isHead = useIsHead();
  const accounts = useAccounts();
  if (!accounts) return <Loading />;
  if (!isHead) return <><PageHeader title={t.accounts.title} /><EmptyState title={t.accounts.headOnly} /></>;
  const waiting = accounts.filter((a) => a.role === "pending");
  const active = accounts.filter((a) => a.role !== "pending");
  const heads = active.filter((a) => a.role === "head").length;
  return (
    <>
      <PageHeader title={t.accounts.title} intro={t.accounts.intro} />
      <Card title={t.accounts.waitingList} aside={<b className="count">{waiting.length}</b>}>
        {waiting.length
          ? <ul className="rows">{waiting.map((a) => <AccountRow key={a.id} account={a} locked={false} />)}</ul>
          : <EmptyState title={t.accounts.noneWaiting} />}
      </Card>
      <Card title={t.accounts.active} aside={<b className="count">{active.length}</b>}>
        <ul className="rows">
          {active.map((a) => <AccountRow key={a.id} account={a} locked={a.role === "head" && heads < 2} />)}
        </ul>
      </Card>
    </>
  );
}
