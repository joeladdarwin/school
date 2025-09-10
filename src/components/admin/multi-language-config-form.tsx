
'use client';

import { useState, useTransition, useEffect } from "react";
import type { LanguageConfig } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { updateLanguageConfigAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

const indianLanguages = [
    { value: 'ta', label: 'தமிழ் (Tamil)' },
    { value: 'hi', label: 'हिन्दी (Hindi)' },
    { value: 'te', label: 'తెలుగు (Telugu)' },
    { value: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
    { value: 'ml', label: 'മലയാളം (Malayalam)' },
    { value: 'mr', label: 'मराठी (Marathi)' },
    { value: 'bn', label: 'বাংলা (Bengali)' },
    { value: 'gu', label: 'ગુજરાતી (Gujarati)' },
    { value: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
];

export function MultiLanguageConfigForm({ initialConfig }: { initialConfig: LanguageConfig }) {
    const [config, setConfig] = useState(initialConfig);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    useEffect(() => {
        // Ensure that if multi-language is disabled, the second language is cleared.
        if (!config.enabled && config.secondLanguage) {
            setConfig(prev => ({...prev, secondLanguage: null}));
        }
    }, [config.enabled, config.secondLanguage]);

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateLanguageConfigAction(config);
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
                <CardTitle>Multi-Language Configuration</CardTitle>
                <CardDescription>
                    Enable a secondary language for your website content.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="multi-language-switch" className="text-base">
                            Enable Multi-Language
                        </Label>
                        <p className="text-sm text-muted-foreground">
                            Allow content to be displayed in a secondary language.
                        </p>
                    </div>
                    <Switch
                        id="multi-language-switch"
                        checked={config.enabled}
                        onCheckedChange={(checked) => setConfig(prev => ({...prev, enabled: checked}))}
                    />
                </div>

                {config.enabled && (
                    <div className="space-y-2">
                        <Label htmlFor="second-language">Select Second Language</Label>
                        <Select
                             value={config.secondLanguage || ''}
                             onValueChange={(value) => setConfig(prev => ({...prev, secondLanguage: value}))}
                        >
                            <SelectTrigger id="second-language">
                                <SelectValue placeholder="Select a language..." />
                            </SelectTrigger>
                            <SelectContent>
                                {indianLanguages.map(lang => (
                                    <SelectItem key={lang.value} value={lang.value}>
                                        {lang.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
                
                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save Configuration"}
                </Button>
            </CardContent>
        </Card>
    );
}
