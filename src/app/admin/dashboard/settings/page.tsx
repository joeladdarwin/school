
import { getMenuConfig } from "@/lib/actions";
import { MenuConfigForm } from "@/components/admin/menu-config-form";
import { ThemeConfigForm } from "@/components/admin/theme-config-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function AdminSettingsPage() {
    const menuConfig = await getMenuConfig();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Site Settings</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage general settings for the website, including navigation menus and color themes.
                </p>
            </div>
            
            <Accordion type="multiple" className="w-full space-y-4" defaultValue={['menu-config']}>
                <AccordionItem value="menu-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Navigation Menu Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <MenuConfigForm initialConfig={menuConfig} />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="theme-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Site Color Theme Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <ThemeConfigForm />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
