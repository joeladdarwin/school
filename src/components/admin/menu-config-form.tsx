
'use client';

import { useState, useTransition } from "react";
import type { MenuConfig } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateMenuConfigAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function MenuConfigForm({ initialConfig }: { initialConfig: MenuConfig }) {
    const [config, setConfig] = useState(initialConfig);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleFeatureToggle = (featureKey: keyof MenuConfig) => {
        setConfig(prevConfig => ({
            ...prevConfig,
            [featureKey]: {
                ...prevConfig[featureKey],
                enabled: !prevConfig[featureKey].enabled,
            },
        }));
    };

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateMenuConfigAction(config);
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
                <CardTitle>Navigation Menu Configuration</CardTitle>
                <CardDescription>
                    Enable or disable menu items that appear in the public website header and footer.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    {Object.entries(config).map(([key, feature]) => (
                        <div key={key} className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label htmlFor={`feature-${key}`}>{feature.label}</Label>
                                <p className="text-sm text-muted-foreground">
                                    {feature.description}
                                </p>
                            </div>
                            <Switch
                                id={`feature-${key}`}
                                checked={feature.enabled}
                                onCheckedChange={() => handleFeatureToggle(key as keyof MenuConfig)}
                            />
                        </div>
                    ))}
                </div>

                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save Menu Configuration"}
                </Button>
            </CardContent>
        </Card>
    );
}
