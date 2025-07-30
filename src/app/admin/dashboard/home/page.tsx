import { getWelcomeMessage } from "@/lib/actions";
import { WelcomeMessageForm } from "@/components/admin/welcome-message-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default async function AdminHomePage() {
    const currentMessage = await getWelcomeMessage();

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold font-headline">Manage Home Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the main welcome message displayed on the public home page.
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
        </div>
    );
}
