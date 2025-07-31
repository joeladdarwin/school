
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { addEventAction, updateEventAction } from "@/lib/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import type { Event } from "@/lib/types";
import Image from "next/image";

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Event' : 'Add Event')}
    </Button>
  );
}

export function EventForm({ 
  onEventAdded, 
  eventToEdit,
  showImageFields = true 
}: { 
  onEventAdded?: () => void, 
  eventToEdit?: Event | null,
  showImageFields?: boolean
}) {
  const action = eventToEdit ? updateEventAction : addEventAction;
  const [initialState, formAction] = useActionState(action, {
    message: "",
    errors: {},
  });

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (initialState.message && !initialState.errors) {
      formRef.current?.reset();
      if (onEventAdded) {
        onEventAdded();
      }
    }
  }, [initialState, onEventAdded]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6" encType="multipart/form-data">
      {eventToEdit && <input type="hidden" name="id" value={eventToEdit.id} />}
      <div className="space-y-2">
        <Label htmlFor="title">Event Title</Label>
        <Input id="title" name="title" defaultValue={eventToEdit?.title} />
        {initialState?.errors?.title && (
          <p className="text-sm text-destructive">{initialState.errors.title.join(", ")}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Event Date</Label>
        <Input id="date" name="date" type="date" defaultValue={eventToEdit?.date.substring(0, 10)} />
        {initialState?.errors?.date && (
          <p className="text-sm text-destructive">{initialState.errors.date.join(", ")}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Event Description</Label>
        <Textarea id="description" name="description" rows={5} defaultValue={eventToEdit?.description} />
        {initialState?.errors?.description && (
          <p className="text-sm text-destructive">{initialState.errors.description.join(", ")}</p>
        )}
      </div>
      
      {showImageFields && (
        <>
            <div className="space-y-2">
                <Label htmlFor="image">Banner Image</Label>
                {eventToEdit?.image && (
                    <div className="relative w-full aspect-video rounded-md overflow-hidden border">
                        <Image src={eventToEdit.image} alt="Current event image" fill className="object-cover" />
                    </div>
                )}
                <Input id="image" name="image" type="file" accept="image/png, image/jpeg, image/webp" />
                <p className="text-xs text-muted-foreground">
                {eventToEdit ? "Leave blank to keep the current image." : "Image is required."}
                </p>
                {initialState?.errors?.image && (
                <p className="text-sm text-destructive">{initialState.errors.image.join(", ")}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="otherImages">Other Images</Label>
                <Input id="otherImages" name="otherImages" type="file" accept="image/png, image/jpeg, image/webp" multiple />
                <p className="text-xs text-muted-foreground">
                    You can select up to 50 images.
                </p>
                {initialState?.errors?.otherImages && (
                    <p className="text-sm text-destructive">{initialState.errors.otherImages.join(", ")}</p>
                )}
            </div>
        </>
      )}
      
      <SubmitButton isEditing={!!eventToEdit} />

      {initialState.message && (
          <Alert variant={initialState.errors && Object.keys(initialState.errors).length > 0 ? 'destructive' : 'default'} className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>{(initialState.errors && Object.keys(initialState.errors).length > 0) ? 'Error' : 'Success'}</AlertTitle>
            <AlertDescription>
              {initialState.message}
            </AlertDescription>
          </Alert>
      )}

    </form>
  );
}
