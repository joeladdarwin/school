
"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useRef } from "react";
import { addEventAction } from "@/lib/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  date: z.string().min(1, "Date is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required.'),
});

type EventFormData = z.infer<typeof eventSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Adding Event..." : "Add Event"}
    </Button>
  );
}

export function EventForm() {
  const [initialState, formAction] = useFormState(addEventAction, {
    message: "",
    errors: {},
  });

  const form = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      date: "",
      description: "",
      image: new File([], ''),
    },
    context: initialState,
  });

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (initialState.message && !initialState.errors) {
      formRef.current?.reset();
    }
  }, [initialState]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Event Title</Label>
        <Input id="title" name="title" />
        {initialState?.errors?.title && (
          <p className="text-sm text-destructive">{initialState.errors.title.join(", ")}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Event Date</Label>
        <Input id="date" name="date" type="date" />
        {initialState?.errors?.date && (
          <p className="text-sm text-destructive">{initialState.errors.date.join(", ")}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Event Description</Label>
        <Textarea id="description" name="description" rows={5} />
        {initialState?.errors?.description && (
          <p className="text-sm text-destructive">{initialState.errors.description.join(", ")}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Event Image</Label>
        <Input id="image" name="image" type="file" accept="image/png, image/jpeg, image/webp" />
        {initialState?.errors?.image && (
            <p className="text-sm text-destructive">{initialState.errors.image.join(", ")}</p>
        )}
      </div>
      
      <SubmitButton />

      {initialState.message && (
          <Alert variant={initialState.errors && Object.keys(initialState.errors).length > 0 ? 'destructive' : 'default'} className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>{initialState.errors && Object.keys(initialState.errors).length > 0 ? 'Error' : 'Success'}</AlertTitle>
            <AlertDescription>
              {initialState.message}
            </AlertDescription>
          </Alert>
      )}

    </form>
  );
}
