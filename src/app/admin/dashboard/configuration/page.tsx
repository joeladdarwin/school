
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig, getStudentConfig, getLabAssistantConfig, getOfficeStaffConfig, getSportsCoachConfig, getCounselorConfig, getItAdminConfig, getSupportStaffConfig } from "@/lib/actions";
import { RoleConfigClient } from "@/components/admin/role-config-client";

export default async function AdminConfigurationPage() {
    const managerConfig = await getManagerConfig();
    const principalConfig = await getPrincipalConfig();
    const accountantConfig = await getAccountantConfig();
    const teacherConfig = await getTeacherConfig();
    const librarianConfig = await getLibrarianConfig();
    const studentConfig = await getStudentConfig();
    const labAssistantConfig = await getLabAssistantConfig();
    const officeStaffConfig = await getOfficeStaffConfig();
    const sportsCoachConfig = await getSportsCoachConfig();
    const counselorConfig = await getCounselorConfig();
    const itAdminConfig = await getItAdminConfig();
    const supportStaffConfig = await getSupportStaffConfig();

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
                initialOfficeStaffConfig={officeStaffConfig}
                initialSportsCoachConfig={sportsCoachConfig}
                initialCounselorConfig={counselorConfig}
                initialItAdminConfig={itAdminConfig}
                initialSupportStaffConfig={supportStaffConfig}
            />
        </div>
    );
}
