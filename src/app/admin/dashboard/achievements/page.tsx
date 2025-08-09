
import { getMetadataForPage } from "@/lib/actions";
import { AchievementsPageClient } from "@/components/admin/achievements-page-client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MetadataForm } from "@/components/admin/metadata-form";

export default async function AdminAchievementsPage() {
    const metadata = await getMetadataForPage('achievements');
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Achievements Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content and SEO settings for the public achievements page.
                </p>
            </div>

            <Accordion type="multiple" defaultValue={['content']} className="w-full space-y-4">
                <AccordionItem value="content" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Page Content
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <AchievementsPageClient />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="seo" className="border rounded-lg bg-card">
                     <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        SEO & Metadata
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <MetadataForm pageKey="achievements" initialData={metadata} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
