
'use client';

import { useState, useTransition, useEffect } from "react";
import { getActiveTheme, updateThemeAction } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const themes = [
    { name: 'Default', value: 'theme-default', primary: 'bg-blue-500', accent: 'bg-yellow-400' },
    { name: 'Ocean', value: 'theme-ocean', primary: 'bg-cyan-600', accent: 'bg-teal-500' },
    { name: 'Sunset', value: 'theme-sunset', primary: 'bg-orange-600', accent: 'bg-purple-600' },
    { name: 'Forest', value: 'theme-forest', primary: 'bg-green-700', accent: 'bg-amber-700' },
    { name: 'Ruby', value: 'theme-ruby', primary: 'bg-red-600', accent: 'bg-amber-400' },
];

export function ThemeConfigForm() {
    const [selectedTheme, setSelectedTheme] = useState('');
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    useEffect(() => {
        getActiveTheme().then(setSelectedTheme);
    }, []);

    const handleSave = () => {
        const formData = new FormData();
        formData.append('theme', selectedTheme);
        startTransition(async () => {
            const result = await updateThemeAction(null, formData);
            if (result.message && !result.errors) {
                toast({ title: "Success", description: result.message });
                // Force a reload to apply the theme class to the root layout
                window.location.reload();
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Color Theme</CardTitle>
                <CardDescription>
                    Select a global color theme for the public-facing website.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <RadioGroup
                    value={selectedTheme}
                    onValueChange={setSelectedTheme}
                    className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
                >
                    {themes.map((theme) => (
                        <Label
                            key={theme.value}
                            htmlFor={theme.value}
                            className={cn(
                                "border-2 rounded-lg p-4 cursor-pointer transition-all",
                                selectedTheme === theme.value ? "border-primary ring-2 ring-primary" : "border-muted"
                            )}
                        >
                            <RadioGroupItem value={theme.value} id={theme.value} className="sr-only" />
                            <div className="flex items-center justify-between">
                                <span className="font-semibold">{theme.name}</span>
                                <div className="flex items-center gap-2">
                                    <div className={cn("h-6 w-6 rounded-full", theme.primary)}></div>
                                    <div className={cn("h-6 w-6 rounded-full", theme.accent)}></div>
                                </div>
                            </div>
                        </Label>
                    ))}
                </RadioGroup>
                
                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save Theme"}
                </Button>
            </CardContent>
        </Card>
    );
}
