import { getWelcomeMessage } from "@/lib/actions";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BannerUploadForm } from "@/components/admin/banner-upload-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function AdminHomePage() {
    const currentMessage = await getWelcomeMessage();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Home Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content displayed on the public home page.
                </p>
            </div>

            <Accordion type="multiple" className="w-full max-w-4xl space-y-4">
                <AccordionItem value="welcome-message" className="border rounded-lg">
                    <AccordionTrigger className="p-6 hover:no-underline">
                        <div className="text-left">
                            <h2 className="text-lg font-semibold">Welcome Message</h2>
                            <p className="text-sm text-muted-foreground">Edit the content below. Click "Update Message" to save the changes.</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                         <WelcomeMessageForm currentMessage={currentMessage} />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="banner-images" className="border rounded-lg">
                     <AccordionTrigger className="p-6 hover:no-underline">
                        <div className="text-left">
                            <h2 className="text-lg font-semibold">Manage Banner Images</h2>
                            <p className="text-sm text-muted-foreground">Upload new images for the home page carousel. Images should be 1200x600 pixels.</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <BannerUploadForm />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
