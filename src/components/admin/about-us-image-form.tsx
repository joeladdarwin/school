
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { updateAboutUsImageAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Terminal } from 'lucide-react';
import Image from 'next/image';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Uploading...' : 'Upload Image'}
    </Button>
  );
}

export function AboutUsImageForm({ currentImage }: { currentImage: string }) {
  const [state, formAction] = useActionState(updateAboutUsImageAction, {
    message: '',
    errors: {},
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>History Section Image</CardTitle>
        <CardDescription>Update the image displayed next to the history text. Recommended size: 600x400 pixels.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <p className="text-sm font-medium mb-2">Current Image</p>
            <div className="relative aspect-[3/2] w-full max-w-sm rounded-md overflow-hidden border">
                <Image src={currentImage} alt="Current history" fill className="object-cover" />
            </div>
        </div>

        <form ref={formRef} action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="historyImage">Upload New Image</Label>
            <Input 
              id="historyImage" 
              name="historyImage" 
              type="file" 
              accept="image/png, image/jpeg, image/webp"
            />
            {state?.errors?.historyImage && (
              <p className="text-sm text-destructive">{state.errors.historyImage.join(', ')}</p>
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
