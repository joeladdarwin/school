
"use client";

import { useState, useTransition } from "react";
import type { ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, StudentConfig, LabAssistantConfig, OfficeStaffConfig, SportsCoachConfig, CounselorConfig, ItAdminConfig, SupportStaffConfig } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateManagerConfigAction, updatePrincipalConfigAction, updateAccountantConfigAction, updateTeacherConfigAction, updateLibrarianConfigAction, updateStudentConfigAction, updateLabAssistantConfigAction, updateOfficeStaffConfigAction, updateSportsCoachConfigAction, updateCounselorConfigAction, updateItAdminConfigAction, updateSupportStaffConfigAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Config = ManagerConfig | PrincipalConfig | AccountantConfig | TeacherConfig | LibrarianConfig | StudentConfig | LabAssistantConfig | OfficeStaffConfig | SportsCoachConfig | CounselorConfig | ItAdminConfig | SupportStaffConfig;

function RoleConfigCard({
    title,
    description,
    config,
    onConfigChange,
    onSave,
    isPending,
}: {
    title: string;
    description: string;
    config: Config;
    onConfigChange: (newConfig: Config) => void;
    onSave: () => void;
    isPending: boolean;
}) {
    const handleRoleToggle = () => {
        onConfigChange({ ...config, enabled: !config.enabled });
    };

    const handleFeatureToggle = (featureKey: string) => {
        onConfigChange({
            ...config,
            features: {
                ...config.features,
                [featureKey]: {
                    ...config.features[featureKey as keyof typeof config.features],
                    enabled: !config.features[featureKey as keyof typeof config.features].enabled,
                },
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </div>
                     <Switch
                        id={`${title}-role-switch`}
                        checked={config.enabled}
                        onCheckedChange={handleRoleToggle}
                    />
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                 {config.enabled && (
                    <div className="space-y-4 transition-opacity duration-300">
                        <h3 className="text-md font-medium text-muted-foreground">Feature Permissions</h3>
                        {Object.entries(config.features).map(([key, feature]) => (
                            <div key={key} className="flex items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <Label htmlFor={`feature-${key}`}>{feature.label}</Label>
                                    <p className="text-sm text-muted-foreground">
                                        {feature.description}
                                    </p>
                                </div>
                                <Switch
                                    id={`feature-${key}`}
                                    checked={feature.enabled}
                                    onCheckedChange={() => handleFeatureToggle(key)}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
             <CardFooter>
                <Button onClick={onSave} disabled={isPending}>
                    {isPending ? `Saving ${title}...` : `Save ${title} Configuration`}
                </Button>
            </CardFooter>
        </Card>
    );
}

export function RoleConfigClient({
    initialManagerConfig,
    initialPrincipalConfig,
    initialAccountantConfig,
    initialTeacherConfig,
    initialLibrarianConfig,
    initialStudentConfig,
    initialLabAssistantConfig,
    initialOfficeStaffConfig,
    initialSportsCoachConfig,
    initialCounselorConfig,
    initialItAdminConfig,
    initialSupportStaffConfig,
}: {
    initialManagerConfig: ManagerConfig;
    initialPrincipalConfig: PrincipalConfig;
    initialAccountantConfig: AccountantConfig;
    initialTeacherConfig: TeacherConfig;
    initialLibrarianConfig: LibrarianConfig;
    initialStudentConfig: StudentConfig;
    initialLabAssistantConfig: LabAssistantConfig;
    initialOfficeStaffConfig: OfficeStaffConfig;
    initialSportsCoachConfig: SportsCoachConfig;
    initialCounselorConfig: CounselorConfig;
    initialItAdminConfig: ItAdminConfig;
    initialSupportStaffConfig: SupportStaffConfig;
}) {
    const [managerConfig, setManagerConfig] = useState(initialManagerConfig);
    const [principalConfig, setPrincipalConfig] = useState(initialPrincipalConfig);
    const [accountantConfig, setAccountantConfig] = useState(initialAccountantConfig);
    const [teacherConfig, setTeacherConfig] = useState(initialTeacherConfig);
    const [librarianConfig, setLibrarianConfig] = useState(initialLibrarianConfig);
    const [studentConfig, setStudentConfig] = useState(initialStudentConfig);
    const [labAssistantConfig, setLabAssistantConfig] = useState(initialLabAssistantConfig);
    const [officeStaffConfig, setOfficeStaffConfig] = useState(initialOfficeStaffConfig);
    const [sportsCoachConfig, setSportsCoachConfig] = useState(initialSportsCoachConfig);
    const [counselorConfig, setCounselorConfig] = useState(initialCounselorConfig);
    const [itAdminConfig, setItAdminConfig] = useState(initialItAdminConfig);
    const [supportStaffConfig, setSupportStaffConfig] = useState(initialSupportStaffConfig);


    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const createSaveHandler = (updateAction: (config: any) => Promise<any>, configToSave: Config) => () => {
        startTransition(async () => {
            const result = await updateAction(configToSave);
            if (result.success) {
                toast({ title: "Success", description: result.message });
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
        });
    };

    return (
       <Accordion type="multiple" className="w-full space-y-4">
            <AccordionItem value="manager-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Manager Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Manager"
                        description="Enable the Manager role and toggle access to specific features."
                        config={managerConfig}
                        onConfigChange={(newConfig) => setManagerConfig(newConfig as ManagerConfig)}
                        onSave={createSaveHandler(updateManagerConfigAction, managerConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="principal-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Principal Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Principal"
                        description="Enable the Principal role and toggle access to specific features."
                        config={principalConfig}
                        onConfigChange={(newConfig) => setPrincipalConfig(newConfig as PrincipalConfig)}
                        onSave={createSaveHandler(updatePrincipalConfigAction, principalConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
            <AccordionItem value="accountant-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Accountant Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Accountant"
                        description="Enable the Accountant role and toggle access to specific features."
                        config={accountantConfig}
                        onConfigChange={(newConfig) => setAccountantConfig(newConfig as AccountantConfig)}
                        onSave={createSaveHandler(updateAccountantConfigAction, accountantConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="teacher-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Teacher Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Teacher"
                        description="Enable the Teacher role and toggle access to specific features."
                        config={teacherConfig}
                        onConfigChange={(newConfig) => setTeacherConfig(newConfig as TeacherConfig)}
                        onSave={createSaveHandler(updateTeacherConfigAction, teacherConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="librarian-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Librarian Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Librarian"
                        description="Enable the Librarian role and toggle access to specific features."
                        config={librarianConfig}
                        onConfigChange={(newConfig) => setLibrarianConfig(newConfig as LibrarianConfig)}
                        onSave={createSaveHandler(updateLibrarianConfigAction, librarianConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
            <AccordionItem value="student-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Student Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Student"
                        description="Enable the Student role and toggle access to specific features."
                        config={studentConfig}
                        onConfigChange={(newConfig) => setStudentConfig(newConfig as StudentConfig)}
                        onSave={createSaveHandler(updateStudentConfigAction, studentConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
            <AccordionItem value="lab-assistant-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Lab Assistant Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Lab Assistant"
                        description="Enable the Lab Assistant role and toggle access to specific features."
                        config={labAssistantConfig}
                        onConfigChange={(newConfig) => setLabAssistantConfig(newConfig as LabAssistantConfig)}
                        onSave={createSaveHandler(updateLabAssistantConfigAction, labAssistantConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="office-staff-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Office Staff Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Office Staff"
                        description="Enable the Office Staff role and toggle access to specific features."
                        config={officeStaffConfig}
                        onConfigChange={(newConfig) => setOfficeStaffConfig(newConfig as OfficeStaffConfig)}
                        onSave={createSaveHandler(updateOfficeStaffConfigAction, officeStaffConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="sports-coach-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Sports Coach Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Sports Coach"
                        description="Enable the Sports Coach role and toggle access to specific features."
                        config={sportsCoachConfig}
                        onConfigChange={(newConfig) => setSportsCoachConfig(newConfig as SportsCoachConfig)}
                        onSave={createSaveHandler(updateSportsCoachConfigAction, sportsCoachConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="counselor-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Counselor Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Counselor"
                        description="Enable the Counselor role and toggle access to specific features."
                        config={counselorConfig}
                        onConfigChange={(newConfig) => setCounselorConfig(newConfig as CounselorConfig)}
                        onSave={createSaveHandler(updateCounselorConfigAction, counselorConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="it-admin-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">IT Administrator Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="IT Administrator"
                        description="Enable the IT Administrator role and toggle access to specific features."
                        config={itAdminConfig}
                        onConfigChange={(newConfig) => setItAdminConfig(newConfig as ItAdminConfig)}
                        onSave={createSaveHandler(updateItAdminConfigAction, itAdminConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
             <AccordionItem value="support-staff-config" className="border rounded-lg bg-card">
                 <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">Support Staff Role</AccordionTrigger>
                 <AccordionContent className="p-6 pt-0">
                    <RoleConfigCard
                        title="Support Staff"
                        description="Enable the Support Staff role and toggle access to specific features."
                        config={supportStaffConfig}
                        onConfigChange={(newConfig) => setSupportStaffConfig(newConfig as SupportStaffConfig)}
                        onSave={createSaveHandler(updateSupportStaffConfigAction, supportStaffConfig)}
                        isPending={isPending}
                    />
                 </AccordionContent>
            </AccordionItem>
       </Accordion>
    );
}
