import { getWelcomeMessage } from "@/lib/actions";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BannerUploadForm } from "@/components/admin/banner-upload-form";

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
            
            <Card className="max-w-4xl">
                <CardHeader>
                    <CardTitle>Welcome Message</CardTitle>
                    <CardDescription>Edit the content below. Click "Update Message" to save the changes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WelcomeMessageForm currentMessage={currentMessage} />
                </CardContent>
            </Card>

            <Card className="max-w-4xl">
                <CardHeader>
                    <CardTitle>Manage Banner Images</CardTitle>
                    <CardDescription>Upload new images for the home page carousel. Images should be 1200x600 pixels.</CardDescription>
                </CardHeader>
                <CardContent>
                    <BannerUploadForm />
                </CardContent>
            </Card>
        </div>
    );
}
