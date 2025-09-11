
'use client';

import { useState, useTransition, useEffect } from "react";
import { getThemeConfig, updateThemeAction } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "../ui/skeleton";

const colorThemes = [
    { name: 'Slate Blue', value: 'theme-slate_blue', primary: 'bg-slate-600', accent: 'bg-slate-200' },
    { name: 'Default', value: 'theme-default', primary: 'bg-blue-500', accent: 'bg-yellow-400' },
    { name: 'Ocean', value: 'theme-ocean', primary: 'bg-cyan-600', accent: 'bg-teal-500' },
    { name: 'Sunset', value: 'theme-sunset', primary: 'bg-orange-600', accent: 'bg-purple-600' },
    { name: 'Forest', value: 'theme-forest', primary: 'bg-green-700', accent: 'bg-amber-700' },
    { name: 'Ruby', value: 'theme-ruby', primary: 'bg-red-600', accent: 'bg-amber-400' },
    { name: 'Sapphire', value: 'theme-sapphire', primary: 'bg-blue-600', accent: 'bg-gray-400' },
    { name: 'Emerald', value: 'theme-emerald', primary: 'bg-emerald-600', accent: 'bg-gray-300' },
    { name: 'Amethyst', value: 'theme-amethyst', primary: 'bg-purple-600', accent: 'bg-purple-200' },
    { name: 'Topaz', value: 'theme-topaz', primary: 'bg-amber-500', accent: 'bg-yellow-700' },
    { name: 'Garnet', value: 'theme-garnet', primary: 'bg-red-800', accent: 'bg-gray-600' },
    { name: 'Aquamarine', value: 'theme-aquamarine', primary: 'bg-cyan-400', accent: 'bg-teal-200' },
    { name: 'Rose', value: 'theme-rose', primary: 'bg-pink-500', accent: 'bg-pink-100' },
    { name: 'Onyx', value: 'theme-onyx', primary: 'bg-gray-900', accent: 'bg-gray-200' },
    { name: 'Citrine', value: 'theme-citrine', primary: 'bg-yellow-500', accent: 'bg-orange-400' },
    { name: 'Jade', value: 'theme-jade', primary: 'bg-green-600', accent: 'bg-green-100' },
    { name: 'Coral', value: 'theme-coral', primary: 'bg-red-400', accent: 'bg-teal-100' },
    { name: 'Lavender', value: 'theme-lavender', primary: 'bg-indigo-400', accent: 'bg-purple-400' },
    { name: 'Mint', value: 'theme-mint', primary: 'bg-emerald-400', accent: 'bg-gray-200' },
    { name: 'Peach', value: 'theme-peach', primary: 'bg-orange-300', accent: 'bg-orange-100' },
];

const backgroundThemes = [
    { name: 'Default', value: 'bg-theme-default', light: 'bg-white', dark: 'bg-slate-900' },
    { name: 'Light', value: 'bg-theme-light', light: 'bg-slate-100', dark: 'bg-slate-800' },
    { name: 'Dark', value: 'bg-theme-dark', light: 'bg-slate-800', dark: 'bg-slate-950' },
    { name: 'Sepia', value: 'bg-theme-sepia', light: 'bg-yellow-50', dark: 'bg-yellow-950' },
    { name: 'Slate', value: 'bg-theme-slate_bg', light: 'bg-slate-200', dark: 'bg-slate-800' },
    { name: 'Sky', value: 'bg-theme-sky', light: 'bg-blue-50', dark: 'bg-blue-950' },
    { name: 'Olive', value: 'bg-theme-olive', light: 'bg-lime-50', dark: 'bg-lime-950' },
    { name: 'Plum', value: 'bg-theme-plum', light: 'bg-purple-50', dark: 'bg-purple-950' },
    { name: 'Cream', value: 'bg-theme-cream', light: 'bg-orange-50', dark: 'bg-orange-950' },
    { name: 'Midnight', value: 'bg-theme-midnight', light: 'bg-gray-800', dark: 'bg-gray-950' },
];

export function ThemeConfigForm() {
    const [colorTheme, setColorTheme] = useState('');
    const [backgroundTheme, setBackgroundTheme] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    useEffect(() => {
        getThemeConfig().then(config => {
            setColorTheme(config.colorTheme);
            setBackgroundTheme(config.backgroundTheme);
            setIsLoading(false);
        });
    }, []);

    const handleSave = () => {
        const formData = new FormData();
        formData.append('colorTheme', colorTheme);
        formData.append('backgroundTheme', backgroundTheme);
        startTransition(async () => {
            const result = await updateThemeAction(null, formData);
            if (result.message && !result.errors) {
                toast({ title: "Success", description: result.message });
                window.location.reload();
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
        });
    };

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-32" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Site Appearance</CardTitle>
                <CardDescription>
                    Select a global color theme and background color for the public-facing website.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <Label className="text-base font-semibold">Accent Colors</Label>
                    <RadioGroup
                        value={colorTheme}
                        onValueChange={setColorTheme}
                        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                    >
                        {colorThemes.map((theme) => (
                            <Label
                                key={theme.value}
                                htmlFor={theme.value}
                                className={cn(
                                    "border-2 rounded-lg p-4 cursor-pointer transition-all",
                                    colorTheme === theme.value ? "border-primary ring-2 ring-primary" : "border-muted"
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
                </div>
                
                <div className="space-y-4">
                    <Label className="text-base font-semibold">Background Color</Label>
                     <RadioGroup
                        value={backgroundTheme}
                        onValueChange={setBackgroundTheme}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                    >
                         {backgroundThemes.map((theme) => (
                            <Label
                                key={theme.value}
                                htmlFor={theme.value}
                                className={cn(
                                    "border-2 rounded-lg p-4 cursor-pointer transition-all",
                                    backgroundTheme === theme.value ? "border-primary ring-2 ring-primary" : "border-muted"
                                )}
                            >
                                <RadioGroupItem value={theme.value} id={theme.value} className="sr-only" />
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">{theme.name}</span>
                                    <div className="flex items-center gap-2 border border-border p-1 rounded-md">
                                        <div className={cn("h-6 w-6 rounded", theme.light)}></div>
                                        <div className={cn("h-6 w-6 rounded", theme.dark)}></div>
                                    </div>
                                </div>
                            </Label>
                        ))}
                    </RadioGroup>
                </div>
                
                <Button onClick={handleSave} disabled={isPending}>
                    {isPending ? "Saving..." : "Save Theme"}
                </Button>
            </CardContent>
        </Card>
    );
}
