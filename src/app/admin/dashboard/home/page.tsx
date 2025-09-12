
import { getWelcomeMessage, getMetadataForPage, getMenuConfig } from "@/lib/actions";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { BannerUploadForm } from "@/components/admin/banner-upload-form";
import { MetadataForm } from "@/components/admin/metadata-form";
import { notFound } from "next/navigation";

export default async function AdminHomePage() {
    const [welcomeMessage, metadata, menuConfig] = await Promise.all([
        getWelcomeMessage(),
        getMetadataForPage('home'),
        getMenuConfig()
    ]);

    if (!menuConfig.home.enabled) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Home Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content and SEO settings for the public home page.
                </p>
            </div>

            <Accordion type="multiple" defaultValue={['content', 'seo']} className="w-full space-y-4">
                <AccordionItem value="content" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Page Content
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 space-y-8">
                        <WelcomeMessageForm currentMessage={welcomeMessage} />
                        <BannerUploadForm />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="seo" className="border rounded-lg bg-card">
                     <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        SEO & Metadata
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <MetadataForm pageKey="home" initialData={metadata} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
