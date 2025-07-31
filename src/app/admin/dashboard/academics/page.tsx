
import { getAcademicsContent } from "@/lib/actions";
import { AcademicsPageClient } from "@/components/admin/academics-page-client";

export default async function AdminAcademicsPage() {
    const departments = await getAcademicsContent();
    return <AcademicsPageClient initialDepartments={departments} />;
}
