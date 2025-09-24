
'use client';

import { useState, useTransition } from 'react';
import type { GtmConfig } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { updateGtmConfig } from '@/lib/actions';

export function GoogleTagManagerForm({ initialConfig }: { initialConfig: GtmConfig }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [headScript, setHeadScript] = useState(initialConfig.headScript || '');
    const [bodyScript, setBodyScript] = useState(initialConfig.bodyScript || '');
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    
    const handleSave = () => {
        startTransition(async () => {
            const result = await updateGtmConfig({
                enabled: true,
                headScript,
                bodyScript,
            });
            
            if (result.success) {
                toast({ title: 'Success', description: 'Google Tag Manager configuration saved.' });
                setIsModalOpen(false);
            } else {
                toast({ title: 'Error', description: 'Failed to save configuration.', variant: 'destructive' });
            }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Google Tag Manager</CardTitle>
                <CardDescription>
                    Configure the Google Tag Manager scripts for your website.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogTrigger asChild>
                         <Button>Configure Google Tag Manager</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>GTM Configuration</DialogTitle>
                             <DialogDescription>
                                Paste the scripts provided by Google Tag Manager into the corresponding sections below.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="gtm-head">Head Section</Label>
                                <Textarea 
                                    id="gtm-head" 
                                    rows={10}
                                    value={headScript}
                                    onChange={(e) => setHeadScript(e.target.value)}
                                    placeholder="Paste the <script> code for the <head> tag here."
                                    className="font-mono text-xs"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="gtm-body">Body Section</Label>
                                <Textarea 
                                    id="gtm-body" 
                                    rows={6}
                                    value={bodyScript}
                                    onChange={(e) => setBodyScript(e.target.value)}
                                    placeholder="Paste the <noscript> code for the <body> tag here."
                                    className="font-mono text-xs"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                            <Button onClick={handleSave} disabled={isPending}>
                                {isPending ? 'Saving...' : 'Save Configuration'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>
    );
}
