
import { getMenuConfig } from "@/lib/actions";
import { MenuConfigForm } from "@/components/admin/menu-config-form";

export default async function AdminSettingsPage() {
    const menuConfig = await getMenuConfig();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Site Settings</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage general settings for the website, including navigation menus.
                </p>
            </div>
            
            <MenuConfigForm initialConfig={menuConfig} />
        </div>
    );
}
