
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateMetadataAction } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import type { PageMetadata } from '@/lib/types';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Metadata'}
    </Button>
  );
}

export function MetadataForm({ pageKey, initialData }: { pageKey: string; initialData: PageMetadata | null }) {
  const [state, formAction] = useActionState(updateMetadataAction, { message: '', errors: {} });
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors && Object.keys(state.errors).length > 0) {
        toast({ title: 'Error', description: state.message, variant: 'destructive' });
      } else {
        toast({ title: 'Success!', description: state.message });
      }
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>SEO & Metadata</CardTitle>
        <CardDescription>
          This information helps search engines understand your page. It will appear in search results.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="pageKey" value={pageKey} />
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input
              id="metaTitle"
              name="metaTitle"
              defaultValue={initialData?.title || ''}
              placeholder="e.g., About Our School | St. Lassalle"
              maxLength={60}
            />
             <p className="text-xs text-muted-foreground">Recommended: 50-60 characters.</p>
            {state?.errors?.title && (
              <p className="text-sm text-destructive">{state.errors.title.join(', ')}</p>
            )}
          </div>
           <div className="space-y-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea
              id="metaDescription"
              name="metaDescription"
              defaultValue={initialData?.description || ''}
              placeholder="A brief summary of the page for search engines."
              rows={4}
              maxLength={160}
            />
            <p className="text-xs text-muted-foreground">Recommended: 150-160 characters.</p>
            {state?.errors?.description && (
              <p className="text-sm text-destructive">{state.errors.description.join(', ')}</p>
            )}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
