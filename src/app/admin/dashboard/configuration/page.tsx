
import { getManagerConfig } from "@/lib/actions";
import { ManagerConfigForm } from "@/components/admin/manager-config-form";

export default async function AdminConfigurationPage() {
    const managerConfig = await getManagerConfig();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Configuration</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage site-wide settings and role-based feature access.
                </p>
            </div>

            <ManagerConfigForm initialConfig={managerConfig} />
        </div>
    );
}
