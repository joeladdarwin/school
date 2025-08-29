
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig, getStudentConfig, getLabAssistantConfig } from "@/lib/actions";
import { RoleConfigClient } from "@/components/admin/role-config-client";

export default async function AdminConfigurationPage() {
    const managerConfig = await getManagerConfig();
    const principalConfig = await getPrincipalConfig();
    const accountantConfig = await getAccountantConfig();
    const teacherConfig = await getTeacherConfig();
    const librarianConfig = await getLibrarianConfig();
    const studentConfig = await getStudentConfig();
    const labAssistantConfig = await getLabAssistantConfig();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Configuration</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage site-wide settings and role-based feature access.
                </p>
            </div>

            <RoleConfigClient
                initialManagerConfig={managerConfig}
                initialPrincipalConfig={principalConfig}
                initialAccountantConfig={accountantConfig}
                initialTeacherConfig={teacherConfig}
                initialLibrarianConfig={librarianConfig}
                initialStudentConfig={studentConfig}
                initialLabAssistantConfig={labAssistantConfig}
            />
        </div>
    );
}
