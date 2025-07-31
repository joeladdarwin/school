
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateAboutUsContentAction } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import type { AboutUsContent } from '@/lib/types';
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

  return (
    <Card>
        <CardHeader>
            <CardTitle>Page Content</CardTitle>
            <CardDescription>Update the text sections of the About Us page.</CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="mission">Our Mission</Label>
                    <Textarea id="mission" name="mission" defaultValue={content.mission} rows={4} />
                    {state?.errors?.mission && <p className="text-sm text-destructive">{state.errors.mission.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="vision">Our Vision</Label>
                    <Textarea id="vision" name="vision" defaultValue={content.vision} rows={4} />
                    {state?.errors?.vision && <p className="text-sm text-destructive">{state.errors.vision.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="values">Our Values</Label>
                    <Textarea id="values" name="values" defaultValue={content.values} rows={4} />
                    {state?.errors?.values && <p className="text-sm text-destructive">{state.errors.values.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="history">Our History</Label>
                    <Textarea id="history" name="history" defaultValue={content.history} rows={8} />
                    {state?.errors?.history && <p className="text-sm text-destructive">{state.errors.history.join(', ')}</p>}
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
