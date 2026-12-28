import { FormScreen } from "@/components/screens/FormScreen";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { course } = await searchParams;
  return <FormScreen courseId={typeof course === "string" ? course : undefined} />;
}
