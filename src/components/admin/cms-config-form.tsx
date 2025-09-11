
'use client';

import { useState, useTransition } from "react";
import type { CmsConfig } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateCmsConfigAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function CmsConfigForm({ initialConfig }: { initialConfig: CmsConfig }) {
    const [config, setConfig] = useState(initialConfig);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateCmsConfigAction(config);
            if (result.success) {
                toast({ title: "Success", description: result.message });
                window.location.reload(); 
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>CMS Features</CardTitle>
                <CardDescription>
                    Enable or disable the core content management features like role and manager configuration.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="cms-switch" className="text-base">
                            Enable CMS
                        </Label>
                        <p className="text-sm text-muted-foreground">
                            Globally enable or disable access to advanced CMS features.
                        </p>
                    </div>
                    <Switch
                        id="cms-switch"
                        checked={config.enabled}
                        onCheckedChange={(checked) => setConfig({ enabled: checked })}
                    />
                </div>
                
                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save CMS Configuration"}
                </Button>
            </CardContent>
        </Card>
    );
}
