import { TransactionsScreen } from "@/components/screens/TransactionsScreen";

type Query = Record<string, string | string[] | undefined>;
const one = (value: Query[string]) => (typeof value === "string" ? value : "");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const show = one(query.show);
  const employee = one(query.employee);
  // The key restarts the filters when a link opens this page with other ones.
  return <TransactionsScreen key={`${show}|${employee}`} show={show} employee={employee} />;
}
