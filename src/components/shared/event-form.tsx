
"use client";

import { useActionState, useState, useTransition, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useEffect as useReactEffect, useRef } from "react";
import { addEventAction, updateEventAction, getLanguageConfig } from "@/lib/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles } from "lucide-react";
import type { Event, LanguageConfig } from "@/lib/types";
import Image from "next/image";
import { generateEventDescription } from "@/ai/flows/generate-event-description";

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
  const [state, formAction] = useActionState(action, {
    message: "",
    errors: {},
  });

  const formRef = useRef<HTMLFormElement>(null);
  const [title, setTitle] = useState(eventToEdit?.title || '');
  const [description, setDescription] = useState(eventToEdit?.description || '');
  const [isGenerating, startGeneratingTransition] = useTransition();
  const [langConfig, setLangConfig] = useState<LanguageConfig | null>(null);

  useEffect(() => {
    getLanguageConfig().then(setLangConfig);
  }, []);

  const handleGenerateDescription = () => {
    startGeneratingTransition(async () => {
      const result = await generateEventDescription({ eventTitle: title });
      if (result?.eventDescription) {
        setDescription(result.eventDescription);
      }
    });
  };

  useReactEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
      if (onEventAdded) {
        onEventAdded();
      }
    }
  }, [state, onEventAdded]);

  const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
  const langKey = langConfig?.secondLanguage as keyof typeof eventToEdit;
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
  const langName = secondLanguageEnabled ? languageMap[langConfig.secondLanguage as string] : '';

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      {eventToEdit && <input type="hidden" name="id" value={eventToEdit.id} />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
            <Label htmlFor="title">Event Title {secondLanguageEnabled && '(English)'}</Label>
            <Input 
            id="title" 
            name="title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100} 
            />
            {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(", ")}</p>}
        </div>
        {secondLanguageEnabled && (
            <div className="space-y-2">
                <Label htmlFor={`title_${langKey}`}>Event Title ({langName})</Label>
                <Input id={`title_${langKey}`} name={`title_${langKey}`} defaultValue={eventToEdit?.[`title_${langKey}`]} maxLength={100} />
            </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground text-right -mt-4">Max 100 characters</p>

      <div className="space-y-2">
        <Label htmlFor="date">Event Date</Label>
        <Input id="date" name="date" type="date" defaultValue={eventToEdit?.date ? eventToEdit.date.substring(0, 10) : ''} />
        {state?.errors?.date && (
          <p className="text-sm text-destructive">{state.errors.date.join(", ")}</p>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="description">Event Description {secondLanguageEnabled && '(English)'}</Label>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleGenerateDescription}
                    disabled={isGenerating || !title}
                >
                    <Sparkles className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Generating...' : 'Generate with AI'}
                </Button>
            </div>
            <Textarea 
                id="description" 
                name="description" 
                rows={5} 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500} 
            />
             {state?.errors?.description && <p className="text-sm text-destructive">{state.errors.description.join(", ")}</p>}
        </div>
         {secondLanguageEnabled && (
            <div className="space-y-2">
                <Label htmlFor={`description_${langKey}`}>Event Description ({langName})</Label>
                <Textarea id={`description_${langKey}`} name={`description_${langKey}`} rows={5} defaultValue={eventToEdit?.[`description_${langKey}`]} maxLength={500} />
            </div>
         )}
      </div>
      <p className="text-xs text-muted-foreground text-right -mt-4">Max 500 characters</p>
      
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
                {eventToEdit ? "Leave blank to keep the current image." : ""}
                </p>
                {state?.errors?.image && (
                <p className="text-sm text-destructive">{state.errors.image.join(", ")}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="otherImages">Other Images</Label>
                <Input id="otherImages" name="otherImages" type="file" accept="image/png, image/jpeg, image/webp" multiple />
                <p className="text-xs text-muted-foreground">
                    You can select up to 50 images.
                </p>
                {state?.errors?.otherImages && (
                    <p className="text-sm text-destructive">{state.errors.otherImages.join(", ")}</p>
                )}
            </div>
        </>
      )}
      
      <SubmitButton isEditing={!!eventToEdit} />

      {state?.message && (
          <Alert variant={(state.errors && Object.keys(state.errors).length > 0) ? 'destructive' : 'default'} className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>{(state.errors && Object.keys(state.errors).length > 0) ? 'Error' : 'Success'}</AlertTitle>
            <AlertDescription>
              {state.message}
            </AlertDescription>
          </Alert>
      )}

    </form>
  );
}
