
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { addAchievementAction, updateAchievementAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Terminal } from "lucide-react";
import type { Achievement, AchievementCategory } from "@/lib/types";
import Image from "next/image";

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Achievement' : 'Add Achievement')}
    </Button>
  );
}

const achievementCategories: AchievementCategory[] = ["Educational", "Sports", "Cultural"];

export function AchievementForm({ onFormSuccess, achievementToEdit }: { onFormSuccess?: () => void, achievementToEdit?: Achievement | null }) {
  const action = achievementToEdit ? updateAchievementAction : addAchievementAction;
  const [state, formAction] = useActionState(action, { message: "", errors: {} });
  const formRef = useRef<HTMLFormElement>(null);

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
      {achievementToEdit && <input type="hidden" name="id" value={achievementToEdit.id} />}
      
      <div className="space-y-2">
        <Label htmlFor="title">Achievement Title</Label>
        <Input id="title" name="title" defaultValue={achievementToEdit?.title} />
        {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(", ")}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="studentName">Student(s) Name</Label>
        <Input id="studentName" name="studentName" defaultValue={achievementToEdit?.studentName} />
        {state?.errors?.studentName && <p className="text-sm text-destructive">{state.errors.studentName.join(", ")}</p>}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" type="date" defaultValue={achievementToEdit?.date} />
            {state?.errors?.date && <p className="text-sm text-destructive">{state.errors.date.join(", ")}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
             <Select name="category" defaultValue={achievementToEdit?.category}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    {achievementCategories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {state?.errors?.category && <p className="text-sm text-destructive">{state.errors.category.join(", ")}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={4} defaultValue={achievementToEdit?.description} />
        {state?.errors?.description && <p className="text-sm text-destructive">{state.errors.description.join(", ")}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Image</Label>
        {achievementToEdit?.image && (
            <div className="relative w-full aspect-video rounded-md overflow-hidden border">
                <Image src={achievementToEdit.image} alt="Current achievement image" fill className="object-cover" />
            </div>
        )}
        <Input id="image" name="image" type="file" accept="image/png, image/jpeg, image/webp" />
        <p className="text-xs text-muted-foreground">
          {achievementToEdit ? "Leave blank to keep the current image." : "Image is required."}
        </p>
        {state?.errors?.image && <p className="text-sm text-destructive">{state.errors.image.join(", ")}</p>}
      </div>

      <SubmitButton isEditing={!!achievementToEdit} />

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
