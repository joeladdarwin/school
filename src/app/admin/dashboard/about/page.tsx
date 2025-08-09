
import { getAboutUsContent, getMetadataForPage } from "@/lib/actions";
import { AboutUsContentForm } from "@/components/admin/about-us-content-form";
import { AboutUsImageForm } from "@/components/admin/about-us-image-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MetadataForm } from "@/components/admin/metadata-form";

export default async function AdminAboutPage() {
    const content = await getAboutUsContent();
    const metadata = await getMetadataForPage('about');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage About Us Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content and SEO settings for the public about us page.
                </p>
            </div>

            <Accordion type="multiple" defaultValue={['content']} className="w-full space-y-4">
                <AccordionItem value="content" className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Page Content
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 space-y-8">
                        <AboutUsContentForm content={content} />
                        <AboutUsImageForm currentImage={content.historyImage} />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="seo" className="border rounded-lg bg-card">
                     <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        SEO & Metadata
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <MetadataForm pageKey="about" initialData={metadata} />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
