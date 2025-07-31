
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateWelcomeMessageAction } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Updating...' : 'Update Message'}
    </Button>
  );
}

export function WelcomeMessageForm({ currentMessage }: { currentMessage: string }) {
  const [state, formAction] = useActionState(updateWelcomeMessageAction, { message: '', errors: {} });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
        // Form submission was successful, no need to reset the form
        // as we want the user to see their updated message.
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <Textarea
        name="welcomeMessage"
        defaultValue={currentMessage}
        rows={8}
        className="max-w-2xl"
      />
      
      <SubmitButton />

      {state?.message && (
        <Alert variant={state.errors ? 'destructive' : 'default'} className="mt-4 max-w-2xl">
          <Terminal className="h-4 w-4" />
          <AlertTitle>{state.errors ? 'Error' : 'Success'}</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
