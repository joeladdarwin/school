
'use client';

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from 'react-dom';
import { resetStaffPasswordAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";

function ResetPasswordSubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Resetting Password..." : "Reset Password"}
        </Button>
    )
}

export function ForgotPasswordDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
    const [state, formAction] = useActionState(resetStaffPasswordAction, { message: null, errors: null });
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.message && !state.errors) {
            formRef.current?.reset();
        }
    }, [state]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Reset Password</DialogTitle>
                    <DialogDescription>
                        Enter your username and a new password.
                    </DialogDescription>
                </DialogHeader>
                <form ref={formRef} action={formAction} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="reset-username">Username / Login ID</Label>
                        <Input id="reset-username" name="username" required />
                        {state?.errors?.username && <p className="text-sm text-destructive">{state.errors.username.join(', ')}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" name="newPassword" type="password" required />
                        {state?.errors?.newPassword && <p className="text-sm text-destructive">{state.errors.newPassword.join(', ')}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" name="confirmPassword" type="password" required />
                        {state?.errors?.confirmPassword && <p className="text-sm text-destructive">{state.errors.confirmPassword.join(', ')}</p>}
                    </div>
                     {state?.message && (
                        <Alert variant={state.errors ? 'destructive' : 'default'}>
                            <Terminal className="h-4 w-4" />
                            <AlertTitle>{state.errors ? 'Error' : 'Success'}</AlertTitle>
                            <AlertDescription>{state.message}</AlertDescription>
                        </Alert>
                    )}
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Cancel</Button>
                        </DialogClose>
                        <ResetPasswordSubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
