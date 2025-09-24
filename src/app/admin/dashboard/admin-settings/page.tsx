
'use client';

import { useActionState, useEffect, useRef, useState } from "react";
import { resetStaffPasswordAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFormStatus } from "react-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Check, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Resetting Password..." : "Reset Password"}
        </Button>
    )
}

export default function AdminSettingsPage() {
    const [state, formAction] = useActionState(resetStaffPasswordAction, { message: null, errors: null });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const [adminUsername, setAdminUsername] = useState<string | null>(null);

    // State for password validation and visibility
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [validations, setValidations] = useState({
        minLength: false,
        hasCapital: false,
        hasSpecial: false,
    });

    useEffect(() => {
        // In a real app, you would get the logged-in user's info from a session.
        // For this mock, we assume the admin username is 'admin'.
        setAdminUsername('admin');
    }, []);

    useEffect(() => {
        if (state.message) {
            if (state.errors) {
                toast({ title: "Error", description: state.message, variant: "destructive" });
            } else {
                toast({ title: "Success", description: state.message });
                formRef.current?.reset();
                setNewPassword('');
                setConfirmPassword('');
            }
        }
    }, [state, toast]);
    
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setNewPassword(value);
        setValidations({
            minLength: value.length >= 8,
            hasCapital: /[A-Z]/.test(value),
            hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(value),
        });
    };

    const PasswordRequirement = ({ label, met }: { label: string, met: boolean }) => (
        <div className={cn("flex items-center text-sm", met ? "text-green-600" : "text-muted-foreground")}>
            <Check className={cn("mr-2 h-4 w-4 transition-opacity", met ? "opacity-100" : "opacity-30")} />
            {label}
        </div>
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Administrator Settings</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage your administrator account credentials.
                </p>
            </div>

            <Card className="max-w-2xl">
                <CardHeader>
                    <CardTitle>Reset Password</CardTitle>
                    <CardDescription>
                        Update the password for your administrator account.
                    </CardDescription>
                </CardHeader>
                <form ref={formRef} action={formAction}>
                    <CardContent className="space-y-4">
                         <input type="hidden" name="username" value={adminUsername || ''} />
                        <div className="space-y-2">
                            <Label htmlFor="oldPassword">Old Password</Label>
                            <Input id="oldPassword" name="oldPassword" type="password" required />
                            {state?.errors?.oldPassword && <p className="text-sm text-destructive">{state.errors.oldPassword.join(', ')}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="newPassword">New Password</Label>
                             <div className="relative">
                                <Input 
                                    id="newPassword" 
                                    name="newPassword" 
                                    type={showNewPassword ? "text" : "password"} 
                                    required 
                                    value={newPassword}
                                    onChange={handlePasswordChange}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                                    onClick={() => setShowNewPassword((prev) => !prev)}
                                >
                                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </Button>
                             </div>
                             <div className="pt-2 space-y-1">
                                <PasswordRequirement label="At least 8 characters long" met={validations.minLength} />
                                <PasswordRequirement label="Contains at least one capital letter" met={validations.hasCapital} />
                                <PasswordRequirement label="Contains at least one special character" met={validations.hasSpecial} />
                            </div>
                             {state?.errors?.newPassword && <p className="text-sm text-destructive mt-2">{state.errors.newPassword.join(', ')}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm New Password</Label>
                             <div className="relative">
                                <Input 
                                    id="confirmPassword" 
                                    name="confirmPassword" 
                                    type={showConfirmPassword ? "text" : "password"} 
                                    required 
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                                >
                                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </Button>
                            </div>
                             {confirmPassword && newPassword !== confirmPassword && (
                                <p className="text-sm text-destructive">Passwords do not match.</p>
                             )}
                             {state?.errors?.confirmPassword && <p className="text-sm text-destructive">{state.errors.confirmPassword.join(', ')}</p>}
                        </div>
                        {state.message && state.errors === null && (
                             <Alert>
                                <Terminal className="h-4 w-4" />
                                <AlertTitle>Success</AlertTitle>
                                <AlertDescription>{state.message}</AlertDescription>
                            </Alert>
                        )}
                         {state.message && state.errors && (
                             <Alert variant="destructive">
                                <Terminal className="h-4 w-4" />
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{state.message}</AlertDescription>
                            </Alert>
                        )}
                    </CardContent>
                    <CardFooter>
                        <SubmitButton />
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
