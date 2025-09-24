

import { getGtmConfig } from "@/lib/actions";
import { GoogleTagManagerForm } from "@/components/admin/google-tag-manager-form";

export default async function SeoPage() {
    const gtmConfig = await getGtmConfig();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">SEO & Analytics</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage integrations for search engine optimization and analytics.
                </p>
            </div>
            
            <GoogleTagManagerForm initialConfig={gtmConfig} />
        </div>
    );
}
