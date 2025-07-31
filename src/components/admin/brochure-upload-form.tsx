
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { uploadBrochureAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Terminal, FileText, Download } from 'lucide-react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Uploading...' : 'Upload Brochure'}
    </Button>
  );
}

export function BrochureUploadForm({ currentBrochureUrl }: { currentBrochureUrl: string | null }) {
  const [state, formAction] = useActionState(uploadBrochureAction, {
    message: '',
    errors: {},
  });
  const formRef = useRef<HTMLFormElement>(null);
  const [brochureUrl, setBrochureUrl] = useState(currentBrochureUrl);

  useEffect(() => {
    if (state.message && !state.errors && state.url) {
      formRef.current?.reset();
      setBrochureUrl(state.url);
    }
  }, [state]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Admissions Brochure</CardTitle>
        <CardDescription>Upload a new PDF brochure. This will replace the current one.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {brochureUrl && (
          <div className="space-y-2">
            <Label>Current Brochure</Label>
            <div className="flex items-center gap-4 p-3 border rounded-md bg-muted">
                <FileText className="h-6 w-6 text-muted-foreground" />
                <p className="flex-grow text-sm font-medium truncate">A brochure is currently available for download.</p>
                <Button asChild variant="outline" size="sm">
                    <Link href={brochureUrl} target="_blank">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Link>
                </Button>
            </div>
          </div>
        )}

        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="brochure">Upload New Brochure (PDF only, max 10MB)</Label>
            <Input 
              id="brochure" 
              name="brochure" 
              type="file" 
              accept="application/pdf"
            />
            {state?.errors?.brochure && (
              <p className="text-sm text-destructive">{state.errors.brochure.join(', ')}</p>
            )}
          </div>
          
          <SubmitButton />

          {state?.message && (
            <Alert variant={state.errors && Object.keys(state.errors).length > 0 ? 'destructive' : 'default'} className="mt-4">
              <Terminal className="h-4 w-4" />
              <AlertTitle>{(state.errors && Object.keys(state.errors).length > 0) ? 'Error' : 'Success'}</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
