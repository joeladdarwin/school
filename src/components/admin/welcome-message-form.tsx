
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getLanguageConfig, updateWelcomeMessageAction } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Label } from '@/components/ui/label';
import type { LanguageConfig } from '@/lib/types';


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Updating...' : 'Update Message'}
    </Button>
  );
}

export function WelcomeMessageForm({ currentMessage }: { currentMessage: any }) {
  const [state, formAction] = useActionState(updateWelcomeMessageAction, { message: '', errors: {} });
  const [langConfig, setLangConfig] = useState<LanguageConfig | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    getLanguageConfig().then(setLangConfig);
  }, []);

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

  const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
  const welcomeMessageKey = secondLanguageEnabled ? `welcomeMessage_${langConfig.secondLanguage}` : '';
  const messageKey = secondLanguageEnabled ? `message_${langConfig.secondLanguage}` : '';
  const translatedWelcomeMessage = currentMessage[messageKey] || '';

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="welcomeMessage">
          Welcome Message {secondLanguageEnabled && '(English)'}
        </Label>
        <Textarea
          id="welcomeMessage"
          name="welcomeMessage"
          defaultValue={currentMessage.message}
          rows={8}
        />
        {state?.errors?.welcomeMessage && <p className="text-sm text-destructive">{state.errors.welcomeMessage.join(', ')}</p>}
      </div>

       {secondLanguageEnabled && (
        <div className="space-y-2">
            <Label htmlFor={welcomeMessageKey}>Welcome Message ({languageMap[langConfig.secondLanguage as string]})</Label>
            <Textarea
                id={welcomeMessageKey}
                name={welcomeMessageKey}
                defaultValue={translatedWelcomeMessage}
                rows={8}
            />
            {state?.errors?.[welcomeMessageKey as keyof typeof state.errors] && <p className="text-sm text-destructive">{state.errors[welcomeMessageKey as keyof typeof state.errors]!.join(', ')}</p>}
        </div>
      )}
      
      <SubmitButton />

      {state?.message && (
        <Alert variant={state.errors ? 'destructive' : 'default'} className="mt-4">
          <Terminal className="h-4 w-4" />
          <AlertTitle>{state.errors ? 'Error' : 'Success'}</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
