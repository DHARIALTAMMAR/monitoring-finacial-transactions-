import type { Transaction } from "@/lib/types";
import { TransactionCard } from "./TransactionCard";
import { TransactionTable } from "./TransactionTable";

/** A table on wide screens and cards on narrow ones; CSS shows one of the two. */
export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  return (
    <>
      <div className="wide-only"><TransactionTable transactions={transactions} /></div>
      <div className="narrow-only card-grid">
        {transactions.map((tx) => <TransactionCard key={tx.id} transaction={tx} />)}
      </div>
    </>
  );
}
