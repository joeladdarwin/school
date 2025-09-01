
'use client';

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { updateLogoAction } from "@/lib/actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Image from "next/image";
import { Icon } from "../icon";

function SubmitButton() {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Uploading...' : 'Upload Logo'}</Button>;
}

export function LogoUploadForm({ currentLogo }: { currentLogo: string | null }) {
    const [state, formAction] = useActionState(updateLogoAction, { message: "", errors: {}, url: null });
    const [logoPreview, setLogoPreview] = useState<string | null>(currentLogo);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.message && !state.errors && state.url) {
            formRef.current?.reset();
            setLogoPreview(state.url);
        }
    }, [state]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>School Logo</CardTitle>
                <CardDescription>Upload a new logo. It will be displayed in the site header. Recommended format: PNG with transparent background.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <p className="text-sm font-medium mb-2">Current Logo</p>
                    <div className="h-20 flex items-center justify-start p-4 border rounded-md bg-muted">
                        {logoPreview ? (
                            <Image src={logoPreview} alt="Current logo" width={64} height={64} className="object-contain" />
                        ) : (
                            <div className="flex items-center gap-2">
                                <Icon className="h-8 w-8 text-primary" />
                                <span className="font-semibold text-xl">Default Logo</span>
                            </div>
                        )}
                    </div>
                </div>

                <form action={formAction} ref={formRef} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="logo">Upload New Logo (Max 2MB)</Label>
                        <Input
                            id="logo"
                            name="logo"
                            type="file"
                            accept="image/png, image/jpeg, image/webp"
                        />
                        {state?.errors?.logo && <p className="text-sm text-destructive mt-1">{state.errors.logo.join(", ")}</p>}
                    </div>

                    <SubmitButton />

                    {state.message && (
                        <Alert variant={state.errors ? 'destructive' : 'default'} className="mt-4">
                            <Terminal className="h-4 w-4" />
                            <AlertTitle>{state.errors ? 'Error' : 'Success'}</AlertTitle>
                            <AlertDescription>{state.message}</AlertDescription>
                        </Alert>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
