"use client";

import Link from "next/link";
import { CourseName } from "@/components/courses/CourseName";
import { DateText } from "@/components/ui/DateText";
import { useI18n } from "@/lib/i18n";
import type { Transaction } from "@/lib/types";
import { DueBadge } from "./DueBadge";
import { EmployeeName } from "./EmployeeName";
import { MissingDocuments } from "./MissingDocuments";
import { StatusBadge } from "./StatusBadge";

export function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  const { t, lang, formatMoney } = useI18n();
  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">{t.field.title}</th>
          <th scope="col">{t.field.status}</th>
          <th scope="col">{t.field.employee}</th>
          <th scope="col">{t.field.receivedDate}</th>
          <th scope="col">{t.field.dueDate}</th>
          <th scope="col" className="num">{t.field.amount}</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx) => (
          <tr key={tx.id}>
            <td>
              <Link href={`/transactions/${tx.id}`} className="row-link">{tx.title[lang]}</Link>
              <span className="sub"><bdi>{tx.id}</bdi> · <CourseName id={tx.courseId} /></span>
              <MissingDocuments transaction={tx} />
            </td>
            <td><StatusBadge status={tx.status} /></td>
            <td><EmployeeName id={tx.employeeId} /></td>
            <td><DateText iso={tx.receivedDate} /></td>
            <td><DateText iso={tx.dueDate} /><DueBadge transaction={tx} /></td>
            <td className="num nowrap">{formatMoney(tx.amount)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
