
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateSchoolNameAction } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save School Name'}
    </Button>
  );
}

export function SchoolNameForm({ currentSchoolName }: { currentSchoolName: string }) {
  const [state, formAction] = useActionState(updateSchoolNameAction, { message: '', errors: {} });
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({ title: 'Error', description: state.message, variant: 'destructive' });
      } else {
        toast({ title: 'Success!', description: state.message });
        window.location.reload();
      }
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>School Name</CardTitle>
        <CardDescription>
          This name will be displayed in the site header, footer, and other key places.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="schoolName">School Name</Label>
            <Input id="schoolName" name="schoolName" defaultValue={currentSchoolName} />
            {state?.errors?.schoolName && (
              <p className="text-sm text-destructive">{state.errors.schoolName.join(', ')}</p>
            )}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
