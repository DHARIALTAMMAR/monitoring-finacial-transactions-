import { DetailScreen } from "@/components/screens/DetailScreen";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <DetailScreen id={(await params).id} />;
}
