
"use client";

import { useState, useTransition } from "react";
import type { ManagerConfig, ManagerFeature } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateManagerConfigAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function ManagerConfigForm({ initialConfig }: { initialConfig: ManagerConfig }) {
    const [config, setConfig] = useState(initialConfig);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleFeatureToggle = (featureKey: keyof ManagerConfig['features']) => {
        setConfig(prevConfig => ({
            ...prevConfig,
            features: {
                ...prevConfig.features,
                [featureKey]: {
                    ...prevConfig.features[featureKey],
                    enabled: !prevConfig.features[featureKey].enabled,
                },
            },
        }));
    };

    const handleRoleToggle = () => {
        setConfig(prevConfig => ({
            ...prevConfig,
            enabled: !prevConfig.enabled,
        }));
    };

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateManagerConfigAction(config);
            if (result.success) {
                toast({ title: "Success", description: result.message });
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manager Role Configuration</CardTitle>
                <CardDescription>
                    Enable or disable the Manager role and toggle access to specific features.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="manager-role-switch" className="text-base">
                            Enable Manager Role
                        </Label>
                        <p className="text-sm text-muted-foreground">
                            Globally enable or disable access for the Manager role.
                        </p>
                    </div>
                    <Switch
                        id="manager-role-switch"
                        checked={config.enabled}
                        onCheckedChange={handleRoleToggle}
                    />
                </div>

                {config.enabled && (
                    <div className="space-y-4 transition-opacity duration-300">
                        <h3 className="text-md font-medium text-muted-foreground">Feature Permissions</h3>
                        {Object.entries(config.features).map(([key, feature]) => (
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
                                    onCheckedChange={() => handleFeatureToggle(key as keyof ManagerConfig['features'])}
                                />
                            </div>
                        ))}
                    </div>
                )}

                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save Configuration"}
                </Button>
            </CardContent>
        </Card>
    );
}
