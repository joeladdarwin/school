
import { getFaqs, getLanguageConfig, getMetadataForPage } from "@/lib/actions";
import { FaqPageClient } from "@/components/admin/faq-page-client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MetadataForm } from "@/components/admin/metadata-form";

export default async function AdminFaqPage() {
    const initialFaqs = await getFaqs();
    const langConfig = await getLanguageConfig();
    const metadata = await getMetadataForPage('faq');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage FAQ Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Add, edit, and delete questions and answers on the FAQ page.
                </p>
            </div>
             <Accordion type="multiple" defaultValue={['content']} className="w-full space-y-4">
                <AccordionItem value="content" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Page Content
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <FaqPageClient initialFaqs={initialFaqs} langConfig={langConfig} />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="seo" className="border rounded-lg bg-card">
                     <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        SEO & Metadata
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <MetadataForm pageKey="faq" initialData={metadata} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
