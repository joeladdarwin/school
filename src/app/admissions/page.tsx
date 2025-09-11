import { getBrochureUrl } from "@/lib/actions";
import AdmissionsPageContent from "./admissions-content";

export default async function AdmissionsPage() {
    const brochureUrl = await getBrochureUrl();
    return <AdmissionsPageContent brochureUrl={brochureUrl} />;
}
