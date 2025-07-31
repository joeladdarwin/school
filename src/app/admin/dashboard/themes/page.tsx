
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { themes, type Theme } from '@/lib/themes';
import { cn } from '@/lib/utils';
import { getActiveTheme, updateThemeAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

export default function AdminThemesPage() {
    const [currentTheme, setCurrentTheme] = useState<string | null>(null);
    const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchTheme = async () => {
            const themeName = await getActiveTheme();
            setCurrentTheme(themeName);
            setSelectedTheme(themeName);
        };
        fetchTheme();
    }, []);

    const handleSave = async () => {
        if (!selectedTheme) return;
        const result = await updateThemeAction(selectedTheme);
        if (result.success) {
            setCurrentTheme(selectedTheme);
            toast({
                title: "Theme Updated",
                description: "Your new theme has been applied successfully.",
            });
        } else {
            toast({
                title: "Error",
                description: "Failed to update the theme.",
                variant: "destructive"
            });
        }
    };

    if (currentTheme === null) {
        return <p>Loading themes...</p>
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Themes</h1>
                <p className="mt-1 text-muted-foreground">
                    Customize the look and feel of your website by selecting a color theme.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Theme Options</CardTitle>
                    <CardDescription>
                        Select a theme to change the color scheme of your public-facing website. Click "Save Theme" to apply the changes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {themes.map((theme) => (
                            <div key={theme.name}>
                                <button
                                    onClick={() => setSelectedTheme(theme.name)}
                                    className={cn(
                                        "w-full border-2 rounded-lg p-1 transition-all",
                                        selectedTheme === theme.name ? "border-primary ring-2 ring-primary" : "border-transparent"
                                    )}
                                >
                                    <div className="bg-card p-4 rounded-md space-y-4">
                                        <h3 className="font-semibold text-lg text-left">{theme.label}</h3>
                                        <div className="flex items-center gap-2">
                                            <div className="h-10 w-10 rounded-full" style={{ backgroundColor: `hsl(${theme.colors.primary})` }}></div>
                                            <div className="h-10 w-10 rounded-full" style={{ backgroundColor: `hsl(${theme.colors.accent})` }}></div>
                                            <div className="h-10 w-10 rounded-full border" style={{ backgroundColor: `hsl(${theme.colors.background})` }}></div>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        ))}
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave} disabled={selectedTheme === currentTheme}>
                       {selectedTheme === currentTheme ? 'Current Theme' : 'Save Theme'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
