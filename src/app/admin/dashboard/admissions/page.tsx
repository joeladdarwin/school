
import { getBrochureUrl } from "@/lib/actions";
import { BrochureUploadForm } from "@/components/admin/brochure-upload-form";

export default async function AdminAdmissionsPage() {
    const brochureUrl = await getBrochureUrl();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Admissions Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Upload and manage the downloadable admissions brochure.
                </p>
            </div>

            <BrochureUploadForm currentBrochureUrl={brochureUrl} />
        </div>
    );
}
