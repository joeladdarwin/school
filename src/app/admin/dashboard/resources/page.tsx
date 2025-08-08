
import { getResources } from "@/lib/actions";
import { ResourceManagementClient } from "@/components/admin/resource-management-client";

export default async function AdminResourcesPage() {
    const resources = await getResources();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage School Resources</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new shared resources like labs or seminar halls, or remove existing ones.
                </p>
            </div>
            <ResourceManagementClient initialResources={resources} />
        </div>
    );
}
