
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { uploadBannerImageAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Uploading..." : "Upload Image"}
    </Button>
  );
}

export function BannerUploadForm() {
  const [state, formAction] = useActionState(uploadBannerImageAction, {
    message: "",
    errors: {},
  });
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="bannerImage">Banner Image</Label>
        <Input 
          id="bannerImage" 
          name="bannerImage" 
          type="file" 
          accept="image/png, image/jpeg, image/webp"
          ref={fileInputRef} 
        />
        {state?.errors?.bannerImage && (
          <p className="text-sm text-destructive">{state.errors.bannerImage.join(", ")}</p>
        )}
      </div>
      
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
