
'use client';

import { useState, useTransition, useEffect } from 'react';
import type { AdmissionsContent, LanguageConfig } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getLanguageConfig, updateAdmissionsContent } from '@/lib/actions';
import { Trash2, GripVertical, Pencil } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const iconOptions: { value: AdmissionStep['icon']; label: string }[] = [
    { value: 'Pencil', label: 'Pencil' },
    { value: 'FileText', label: 'Document' },
    { value: 'Users', label: 'People' },
    { value: 'UserCheck', label: 'User Check' },
];

export function AdmissionsContentForm({ initialContent }: { initialContent: AdmissionsContent }) {
    const [content, setContent] = useState(initialContent);
    const [isPending, startTransition] = useTransition();
    const [langConfig, setLangConfig] = useState<LanguageConfig | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        getLanguageConfig().then(setLangConfig);
    }, []);

    const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
    const langKey = langConfig?.secondLanguage || '';
    const languageMap: Record<string, string> = {
      'hi': 'Hindi',
      'ta': 'Tamil',
      'ml': 'Malayalam',
      'mr': 'Marathi',
      'te': 'Telugu',
      'kn': 'Kannada',
      'bn': 'Bengali',
      'gu': 'Gujarati',
      'pa': 'Punjabi',
    };
    const langName = secondLanguageEnabled ? languageMap[langKey] : '';

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setContent(prev => ({ ...prev, [name]: value }));
    };

    const handleStepChange = (index: number, field: string, value: string) => {
        const newSteps = [...content.admissionSteps];
        (newSteps[index] as any)[field] = value;
        setContent(prev => ({ ...prev, admissionSteps: newSteps }));
    };
    
    const handleDateChange = (index: number, field: 'date' | 'event' | `event_${string}`, value: string) => {
        const newDates = [...content.keyDates];
        (newDates[index] as any)[field] = value;
        setContent(prev => ({ ...prev, keyDates: newDates }));
    };

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateAdmissionsContent(content);
            if (result.success) {
                toast({ title: 'Success', description: 'Admissions page content has been updated.' });
            } else {
                toast({ title: 'Error', description: 'Failed to update content.', variant: 'destructive' });
            }
        });
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Page Descriptions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="description">Main Description {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="description" name="description" value={content.description} onChange={handleInputChange} />
                    </div>
                     {secondLanguageEnabled && (
                        <div className="space-y-2">
                            <Label htmlFor={`description_${langKey}`}>Main Description ({langName})</Label>
                            <Textarea id={`description_${langKey}`} name={`description_${langKey}`} value={content[`description_${langKey}`] || ''} onChange={handleInputChange} />
                        </div>
                    )}
                     <div className="space-y-2">
                        <Label htmlFor="processTitle">Process Section Title {secondLanguageEnabled && '(English)'}</Label>
                        <Input id="processTitle" name="processTitle" value={content.processTitle} onChange={handleInputChange} />
                    </div>
                     {secondLanguageEnabled && (
                        <div className="space-y-2">
                            <Label htmlFor={`processTitle_${langKey}`}>Process Section Title ({langName})</Label>
                            <Input id={`processTitle_${langKey}`} name={`processTitle_${langKey}`} value={content[`processTitle_${langKey}`] || ''} onChange={handleInputChange} />
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Admission Process Steps</CardTitle>
                    <CardDescription>Drag to reorder steps. The step number will update automatically.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {content.admissionSteps.map((step, index) => (
                        <Card key={index} className="p-4 space-y-4">
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Title {secondLanguageEnabled && '(English)'}</Label>
                                    <Input value={step.title} onChange={(e) => handleStepChange(index, 'title', e.target.value)} />
                                </div>
                                {secondLanguageEnabled && (
                                    <div className="space-y-2">
                                        <Label>Title ({langName})</Label>
                                        <Input value={step[`title_${langKey}` as keyof typeof step] || ''} onChange={(e) => handleStepChange(index, `title_${langKey}`, e.target.value)} />
                                    </div>
                                )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Description {secondLanguageEnabled && '(English)'}</Label>
                                    <Textarea value={step.description} onChange={(e) => handleStepChange(index, 'description', e.target.value)} />
                                </div>
                                {secondLanguageEnabled && (
                                     <div className="space-y-2">
                                        <Label>Description ({langName})</Label>
                                        <Textarea value={step[`description_${langKey}` as keyof typeof step] || ''} onChange={(e) => handleStepChange(index, `description_${langKey}`, e.target.value)} />
                                    </div>
                                )}
                            </div>
                             <div className="space-y-2">
                                <Label>Icon</Label>
                                <Select value={step.icon} onValueChange={(value) => handleStepChange(index, 'icon', value)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {iconOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </Card>
                    ))}
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Key Dates</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                    {content.keyDates.map((date, index) => (
                        <Card key={index} className="p-4 space-y-4">
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                 <div className="space-y-2 sm:col-span-1">
                                    <Label>Date</Label>
                                    <Input value={date.date} onChange={(e) => handleDateChange(index, 'date', e.target.value)} />
                                </div>
                                <div className="space-y-2 sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <Label>Event {secondLanguageEnabled && '(English)'}</Label>
                                        <Input value={date.event} onChange={(e) => handleDateChange(index, 'event', e.target.value)} />
                                    </div>
                                    {secondLanguageEnabled && (
                                        <div>
                                            <Label>Event ({langName})</Label>
                                            <Input value={date[`event_${langKey}` as keyof typeof date] || ''} onChange={(e) => handleDateChange(index, `event_${langKey}`, e.target.value)} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                 </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Call to Action Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="readyToApplyTitle">Title {secondLanguageEnabled && '(English)'}</Label>
                        <Input id="readyToApplyTitle" name="readyToApplyTitle" value={content.readyToApplyTitle} onChange={handleInputChange} />
                    </div>
                     {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`readyToApplyTitle_${langKey}`}>Title ({langName})</Label>
                            <Input id={`readyToApplyTitle_${langKey}`} name={`readyToApplyTitle_${langKey}`} value={content[`readyToApplyTitle_${langKey}`] || ''} onChange={handleInputChange} />
                        </div>
                     )}
                     <div className="space-y-2">
                        <Label htmlFor="readyToApplyDescription">Description {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="readyToApplyDescription" name="readyToApplyDescription" value={content.readyToApplyDescription} onChange={handleInputChange} />
                    </div>
                     {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`readyToApplyDescription_${langKey}`}>Description ({langName})</Label>
                            <Textarea id={`readyToApplyDescription_${langKey}`} name={`readyToApplyDescription_${langKey}`} value={content[`readyToApplyDescription_${langKey}`] || ''} onChange={handleInputChange} />
                        </div>
                     )}
                </CardContent>
            </Card>

            <Button onClick={handleSave} disabled={isPending}>
                {isPending ? 'Saving...' : 'Save All Changes'}
            </Button>
        </div>
    );
}
