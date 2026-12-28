"use client";

import Link from "next/link";
import { DateText } from "@/components/ui/DateText";
import { useI18n } from "@/lib/i18n";
import type { Transaction } from "@/lib/types";
import { DueBadge } from "./DueBadge";
import { EmployeeName } from "./EmployeeName";
import { MissingDocuments } from "./MissingDocuments";
import { StatusBadge } from "./StatusBadge";

interface Props {
  transaction: Transaction;
  /** Hidden where the surrounding section already names the stage. */
  showStatus?: boolean;
  children?: React.ReactNode;
}

export function TransactionCard({ transaction: tx, showStatus = true, children }: Props) {
  const { t, lang, formatMoney } = useI18n();
  return (
    <article className="tx-card">
      <div className="tx-top">
        <span className="sub"><bdi>{tx.id}</bdi></span>
        <DueBadge transaction={tx} />
      </div>
      <Link href={`/transactions/${tx.id}`} className="row-link">{tx.title[lang]}</Link>
      <dl className="tx-facts">
        <div><dt>{t.field.employee}</dt><dd><EmployeeName id={tx.employeeId} /></dd></div>
        <div><dt>{t.field.receivedDate}</dt><dd><DateText iso={tx.receivedDate} /></dd></div>
      </dl>
      <div className="tx-top">
        <strong>{formatMoney(tx.amount)}</strong>
        {showStatus && <StatusBadge status={tx.status} />}
      </div>
      <MissingDocuments transaction={tx} />
      {children}
    </article>
  );
}
