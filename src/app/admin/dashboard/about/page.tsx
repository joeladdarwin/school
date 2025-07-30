
import { getAboutUsContent } from "@/lib/actions";
import { AboutUsContentForm } from "@/components/admin/about-us-content-form";
import { AboutUsImageForm } from "@/components/admin/about-us-image-form";

export default async function AdminAboutPage() {
    const content = await getAboutUsContent();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage About Us Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the content displayed on the public about us page.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                <AboutUsContentForm content={content} />
                <AboutUsImageForm currentImage={content.historyImage} />
            </div>
        </div>
    );
}
