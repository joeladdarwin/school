
"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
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
    },
    context: initialState,
  });

  useEffect(() => {
    if (initialState.message && !initialState.errors) {
      form.reset();
    }
  }, [initialState, form]);

  return (
    <Card>
      <CardContent className="p-6">
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input id="title" {...form.register("title")} />
            {form.formState.errors.title && (
              <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>
            )}
            {initialState?.errors?.title && (
              <p className="text-sm text-destructive">{initialState.errors.title.join(", ")}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Event Date</Label>
            <Input id="date" type="date" {...form.register("date")} />
             {form.formState.errors.date && (
              <p className="text-sm text-destructive">{form.formState.errors.date.message}</p>
            )}
            {initialState?.errors?.date && (
              <p className="text-sm text-destructive">{initialState.errors.date.join(", ")}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="description">Event Description</Label>
            </div>
            <Textarea id="description" rows={5} {...form.register("description")} />
            {form.formState.errors.description && (
              <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
            )}
            {initialState?.errors?.description && (
              <p className="text-sm text-destructive">{initialState.errors.description.join(", ")}</p>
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
      </CardContent>
    </Card>
  );
}
