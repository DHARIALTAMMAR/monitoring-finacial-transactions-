import { CourseDetailScreen } from "@/components/screens/CourseDetailScreen";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <CourseDetailScreen id={(await params).id} />;
}
