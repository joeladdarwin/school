
import { getWelcomeMessage, getMetadataForPage } from "@/lib/actions";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BannerUploadForm } from "@/components/admin/banner-upload-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MetadataForm } from "@/components/admin/metadata-form";

export default async function AdminHomePage() {
    const currentMessage = await getWelcomeMessage();
    const metadata = await getMetadataForPage('home');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Home Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content and SEO settings for the public home page.
                </p>
            </div>

            <Accordion type="multiple" defaultValue={['welcome-message']} className="w-full space-y-4">
                <AccordionItem value="welcome-message" className="border rounded-lg">
                    <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Welcome Message
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <WelcomeMessageForm currentMessage={currentMessage} />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="banner-images" className="border rounded-lg">
                     <AccordionTrigger className="p-6 hover:no-underline text-lg font-semibold">
                        Manage Banner Images
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <BannerUploadForm />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="seo" className="border rounded-lg">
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
