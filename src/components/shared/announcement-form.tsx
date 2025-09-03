
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { addAnnouncementAction, updateAnnouncementAction } from "@/lib/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import type { Announcement } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, parseISO } from "date-fns";

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Announcement' : 'Add Announcement')}
    </Button>
  );
}

export function AnnouncementForm({ onFormSuccess, announcementToEdit }: { onFormSuccess?: () => void, announcementToEdit?: Announcement | null }) {
  const action = announcementToEdit ? updateAnnouncementAction : addAnnouncementAction;
  const [state, formAction] = useActionState(action, {
    message: "",
    errors: {},
  });
  
  const formRef = useRef<HTMLFormElement>(null);
  const [showExpiration, setShowExpiration] = useState(!!announcementToEdit?.expiresAt);

  const defaultDateTime = announcementToEdit?.expiresAt 
    ? format(parseISO(announcementToEdit.expiresAt), "yyyy-MM-dd'T'HH:mm")
    : "";

  useEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
      if (onFormSuccess) {
        onFormSuccess();
      }
    }
  }, [state, onFormSuccess]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
        {announcementToEdit && <input type="hidden" name="id" value={announcementToEdit.id} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="title">Title / Subject</Label>
                <Input id="title" name="title" placeholder="e.g., School Reopening Date" defaultValue={announcementToEdit?.title} />
                {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(', ')}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="target">Audience</Label>
                <Select name="target" defaultValue={announcementToEdit?.target || "Everyone"}>
                    <SelectTrigger id="target">
                        <SelectValue placeholder="Select an audience" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Everyone">Everyone</SelectItem>
                        <SelectItem value="Teachers Only">Teachers Only</SelectItem>
                        <SelectItem value="Parents Only">Parents Only</SelectItem>
                    </SelectContent>
                </Select>
                {state?.errors?.target && <p className="text-sm text-destructive">{state.errors.target.join(', ')}</p>}
            </div>
        </div>
        <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={6} placeholder="Type your announcement here..." defaultValue={announcementToEdit?.message} />
             {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(', ')}</p>}
        </div>

        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Checkbox 
                    id="set-expiration" 
                    name="setExpiration"
                    checked={showExpiration} 
                    onCheckedChange={(checked) => setShowExpiration(checked as boolean)}
                />
                <Label htmlFor="set-expiration">Set Expiration Date</Label>
            </div>
            <div className={cn("space-y-2 transition-all duration-300", showExpiration ? "opacity-100 max-h-40" : "opacity-0 max-h-0 overflow-hidden")}>
                <Label htmlFor="expiresAt">Expires On</Label>
                <Input id="expiresAt" name="expiresAt" type="datetime-local" defaultValue={defaultDateTime}/>
                {state?.errors?.expiresAt && <p className="text-sm text-destructive">{state.errors.expiresAt.join(', ')}</p>}
            </div>
        </div>

        <SubmitButton isEditing={!!announcementToEdit} />

        {state.message && (
          <Alert variant={state.errors && Object.keys(state.errors).length > 0 ? 'destructive' : 'default'} className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>{(state.errors && Object.keys(state.errors).length > 0) ? 'Error' : 'Success'}</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}
    </form>
  );
}
