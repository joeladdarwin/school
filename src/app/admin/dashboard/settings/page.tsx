

import { getMenuConfig, getSchoolName, getLogoUrl, getLanguageConfig, getCmsConfig } from "@/lib/actions";
import { MenuConfigForm } from "@/components/admin/menu-config-form";
import { ThemeConfigForm } from "@/components/admin/theme-config-form";
import { SchoolNameForm } from "@/components/admin/school-name-form";
import { LogoUploadForm } from "@/components/admin/logo-upload-form";
import { MultiLanguageConfigForm } from "@/components/admin/multi-language-config-form";
import { CmsConfigForm } from "@/components/admin/cms-config-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { BannerUploadForm } from "@/components/admin/banner-upload-form";
import { getWelcomeMessage, getMetadataForPage } from "@/lib/actions";

export default async function AdminSettingsPage() {
    const menuConfig = await getMenuConfig();
    const schoolName = await getSchoolName();
    const logoUrl = await getLogoUrl();
    const languageConfig = await getLanguageConfig();
    const cmsConfig = await getCmsConfig();
    const currentMessage = await getWelcomeMessage();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Site Settings</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage general settings for the website, including navigation menus and color themes.
                </p>
            </div>
            
            <Accordion type="multiple" className="w-full space-y-4" defaultValue={['cms-config']}>
                 <AccordionItem value="cms-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        CMS Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <CmsConfigForm initialConfig={cmsConfig} />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="language-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Multi-Language Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <MultiLanguageConfigForm initialConfig={languageConfig} />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="menu-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Navigation Menu Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <MenuConfigForm initialConfig={menuConfig} />
                    </AccordionContent>
                </AccordionItem>

                 {menuConfig.home.enabled && (
                    <AccordionItem value="home-page-content" className="border rounded-lg bg-card">
                         <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                            Home Page Content
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-6">
                            <WelcomeMessageForm currentMessage={currentMessage} />
                            <BannerUploadForm />
                        </AccordionContent>
                    </AccordionItem>
                 )}

                <AccordionItem value="theme-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Site Appearance Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <ThemeConfigForm />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="school-name-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        School Name Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <SchoolNameForm currentSchoolName={schoolName} />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="logo-config" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Logo Configuration
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <LogoUploadForm currentLogo={logoUrl} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
