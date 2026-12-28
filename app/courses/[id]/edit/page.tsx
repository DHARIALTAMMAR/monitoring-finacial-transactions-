import { CourseFormScreen } from "@/components/screens/CourseFormScreen";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <CourseFormScreen id={(await params).id} />;
}
