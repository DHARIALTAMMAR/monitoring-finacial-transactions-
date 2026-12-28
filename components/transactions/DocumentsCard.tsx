"use client";

import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n";
import { DOCUMENTS, type Transaction } from "@/lib/types";
import { DocumentRow } from "./DocumentRow";
import { MissingDocuments } from "./MissingDocuments";

export function DocumentsCard({ transaction }: { transaction: Transaction }) {
  const { t } = useI18n();
  return (
    <Card title={t.docs.title} aside={<MissingDocuments transaction={transaction} />}>
      <ul className="rows">
        {DOCUMENTS.map((kind) => <DocumentRow key={kind} transaction={transaction} kind={kind} />)}
      </ul>
      <p className="sub">{t.docs.rules}</p>
    </Card>
  );
}
