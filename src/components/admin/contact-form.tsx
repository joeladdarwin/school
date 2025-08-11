
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateContactInfoAction } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import type { ContactInfo } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Contact Info'}
    </Button>
  );
}

export function ContactForm({ contactInfo }: { contactInfo: ContactInfo }) {
  const [state, formAction] = useActionState(updateContactInfoAction, { message: '', errors: {} });

  return (
    <Card>
        <CardHeader>
            <CardTitle>Contact Details</CardTitle>
            <CardDescription>Update the main contact details for the school.</CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Office Name</Label>
                    <Input id="name" name="name" defaultValue={contactInfo.name} />
                    {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" defaultValue={contactInfo.email} />
                    {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" defaultValue={contactInfo.phone} />
                    {state?.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" defaultValue={contactInfo.address} />
                    {state?.errors?.address && <p className="text-sm text-destructive">{state.errors.address.join(', ')}</p>}
                </div>

                <SubmitButton />

                {state?.message && (
                    <Alert variant={state.errors && Object.keys(state.errors).length > 0 ? 'destructive' : 'default'} className="mt-4">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>{state.errors && Object.keys(state.errors).length > 0 ? 'Error' : 'Success'}</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                    </Alert>
                )}
            </form>
        </CardContent>
    </Card>
  );
}
