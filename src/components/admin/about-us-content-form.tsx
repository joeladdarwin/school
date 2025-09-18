
'use client';

import { useActionState, useState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { updateAboutUsContentAction, getLanguageConfig } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import type { AboutUsContent, LanguageConfig } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Content'}
    </Button>
  );
}

export function AboutUsContentForm({ content }: { content: AboutUsContent }) {
  const [state, formAction] = useActionState(updateAboutUsContentAction, { message: '', errors: {} });
  const [langConfig, setLangConfig] = useState<LanguageConfig | null>(null);

  useEffect(() => {
    getLanguageConfig().then(setLangConfig);
  }, []);

  const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
  const langKey = langConfig?.secondLanguage as keyof typeof content;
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
  const langName = secondLanguageEnabled ? languageMap[langConfig.secondLanguage as string] : '';

  return (
    <Card>
        <CardHeader>
            <CardTitle>Page Content</CardTitle>
            <CardDescription>Update the text sections of the About Us page.</CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="mission">Our Mission {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="mission" name="mission" defaultValue={content.mission} rows={4} />
                        {state?.errors?.mission && <p className="text-sm text-destructive">{state.errors.mission.join(', ')}</p>}
                    </div>
                     {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`mission_${langKey}`}>Our Mission ({langName})</Label>
                            <Textarea id={`mission_${langKey}`} name={`mission_${langKey}`} defaultValue={content[`mission_${langKey}`]} rows={4} />
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="vision">Our Vision {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="vision" name="vision" defaultValue={content.vision} rows={4} />
                        {state?.errors?.vision && <p className="text-sm text-destructive">{state.errors.vision.join(', ')}</p>}
                    </div>
                     {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`vision_${langKey}`}>Our Vision ({langName})</Label>
                            <Textarea id={`vision_${langKey}`} name={`vision_${langKey}`} defaultValue={content[`vision_${langKey}`]} rows={4} />
                        </div>
                    )}
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="values">Our Values {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="values" name="values" defaultValue={content.values} rows={4} />
                        {state?.errors?.values && <p className="text-sm text-destructive">{state.errors.values.join(', ')}</p>}
                    </div>
                    {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`values_${langKey}`}>Our Values ({langName})</Label>
                            <Textarea id={`values_${langKey}`} name={`values_${langKey}`} defaultValue={content[`values_${langKey}`]} rows={4} />
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="history">Our History {secondLanguageEnabled && '(English)'}</Label>
                        <Textarea id="history" name="history" defaultValue={content.history} rows={8} />
                        {state?.errors?.history && <p className="text-sm text-destructive">{state.errors.history.join(', ')}</p>}
                    </div>
                    {secondLanguageEnabled && (
                         <div className="space-y-2">
                            <Label htmlFor={`history_${langKey}`}>Our History ({langName})</Label>
                            <Textarea id={`history_${langKey}`} name={`history_${langKey}`} defaultValue={content[`history_${langKey}`]} rows={8} />
                        </div>
                    )}
                </div>

                <SubmitButton />

                {state?.message && (
                    <Alert variant={state.errors ? 'destructive' : 'default'} className="mt-4">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>{state.errors ? 'Error' : 'Success'}</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                    </Alert>
                )}
            </form>
        </CardContent>
    </Card>
  );
}
