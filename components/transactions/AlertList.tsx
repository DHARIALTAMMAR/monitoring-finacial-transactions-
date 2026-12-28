"use client";

import Link from "next/link";
import { DateText } from "@/components/ui/DateText";
import { useI18n } from "@/lib/i18n";
import type { Transaction } from "@/lib/types";
import { DueBadge } from "./DueBadge";
import { EmployeeName } from "./EmployeeName";
import { MissingDocuments } from "./MissingDocuments";
import { StatusBadge } from "./StatusBadge";

export function AlertList({ transactions }: { transactions: Transaction[] }) {
  const { t, lang } = useI18n();
  return (
    <ul className="alert-list">
      {transactions.map((tx) => (
        <li key={tx.id}>
          <div className="alert-main">
            <Link href={`/transactions/${tx.id}`} className="row-link">{tx.title[lang]}</Link>
            <span className="sub"><bdi>{tx.id}</bdi> · <EmployeeName id={tx.employeeId} /></span>
            <MissingDocuments transaction={tx} />
          </div>
          <dl className="alert-dates">
            <div><dt>{t.alerts.received}</dt><dd><DateText iso={tx.receivedDate} /></dd></div>
            <div><dt>{t.alerts.due}</dt><dd><DateText iso={tx.dueDate} /></dd></div>
          </dl>
          <div className="alert-state">
            <DueBadge transaction={tx} />
            <StatusBadge status={tx.status} />
          </div>
        </li>
      ))}
    </ul>
  );
}
