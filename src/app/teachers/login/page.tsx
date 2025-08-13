
"use client";

import { useState } from 'react';
import { useForm, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Megaphone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig, resetStaffPasswordAction } from '@/lib/actions';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import * as bcrypt from 'bcryptjs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { Logo } from '@/components/logo';

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const mockAnnouncements = [
    "School will be closed on Monday for a public holiday.",
    "Annual sports day will be held on the 15th of next month.",
    "Submit your science fair projects by the end of this week.",
    "Parent-teacher meetings are scheduled for next Saturday.",
    "Library will remain closed for maintenance this Friday."
]

function ResetPasswordSubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Resetting Password..." : "Reset Password"}
        </Button>
    )
}

function ForgotPasswordDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
    const [state, formAction] = useActionState(resetStaffPasswordAction, { message: null, errors: null });
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.message && !state.errors) {
            formRef.current?.reset();
            // We could automatically close the dialog on success, or let the user do it.
            // onOpenChange(false); 
        }
    }, [state, onOpenChange]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Reset Password</DialogTitle>
                    <DialogDescription>
                        Enter your username and a new password. This only works for Manager accounts.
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

export default function StaffLoginPage() {
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);


  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoginError(null);
    try {
        const adminDocRef = doc(db, 'administrator', data.username);
        const adminDoc = await getDoc(adminDocRef);

        if (adminDoc.exists()) {
            const adminData = adminDoc.data();
            const passwordMatch = await bcrypt.compare(data.password, adminData.password);
            
            if (passwordMatch) {
                if (adminData.role === 'Manager') {
                    const managerConfig = await getManagerConfig();
                    if (managerConfig.enabled) {
                        setLoginError(null);
                        router.push('/manager/dashboard');
                    } else {
                        setLoginError("Manager role has been disabled by the administrator.");
                    }
                } else {
                    setLoginError("Invalid role found for administrator.");
                }
            } else {
                setLoginError("Invalid username or password.");
            }
            return;
        }

        // Fallback for other hardcoded roles for demonstration
        const isTeacherLogin = /^Teacher([1-9]|10)$/.test(data.username);

        if (data.username === "principal" && data.password === "teacher") {
            const principalConfig = await getPrincipalConfig();
            if (principalConfig.enabled) {
                setLoginError(null);
                router.push('/principal/dashboard');
            } else {
                 setLoginError("Principal role has been disabled by the administrator.");
            }
        } else if (isTeacherLogin && data.password === "password") {
            const teacherConfig = await getTeacherConfig();
            if(teacherConfig.enabled) {
                setLoginError(null);
                if (typeof window !== 'undefined') {
                  localStorage.setItem('teacherUsername', data.username);
                }
                router.push('/teachers/dashboard');
            } else {
                setLoginError("Teacher role has been disabled by the administrator.");
            }
        } else if (data.username === "accountant" && data.password === "teacher") {
            const accountantConfig = await getAccountantConfig();
            if (accountantConfig.enabled) {
                setLoginError(null);
                router.push('/accountant/dashboard');
            } else {
                setLoginError("Accountant role has been disabled by the administrator.");
            }
        } else if (data.username === "librarian" && data.password === "teacher") {
            const librarianConfig = await getLibrarianConfig();
            if (librarianConfig.enabled) {
                setLoginError(null);
                router.push('/librarian/dashboard');
            } else {
                setLoginError("Librarian role has been disabled by the administrator.");
            }
        }
        else {
            setLoginError("Invalid username or password.");
        }
    } catch(e) {
        console.error(e);
        setLoginError("An error occurred during login.");
    }
  };

  return (
    <>
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <h1 className="text-3xl font-bold font-headline">Staff Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your dashboard
            </p>
          </div>
           <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                placeholder="e.g., Teacher1 or principal" 
                {...register("username")}
              />
              {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                     <Button type="button" variant="link" className="p-0 h-auto text-sm" onClick={() => setIsForgotModalOpen(true)}>
                        Forgot password?
                    </Button>
                </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            
            {loginError && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Login Failed</AlertTitle>
                <AlertDescription>{loginError}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Login"}
            </Button>
          </form>
        </div>
      </div>
      <div className="hidden bg-muted lg:flex items-center justify-center p-8">
        <Card className="w-full max-w-md">
            <CardHeader>
                <div className="flex items-center gap-3 text-primary">
                    <Megaphone className="h-6 w-6" />
                    <CardTitle className="font-headline">Principal's Announcements</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="relative h-64 overflow-hidden">
                    <div className="absolute top-0 animate-marquee-long space-y-4">
                       {mockAnnouncements.map((ann, i) => (
                           <p key={i} className="text-muted-foreground text-lg py-2">{ann}</p>
                       ))}
                       {/* Duplicate for seamless loop */}
                        {mockAnnouncements.map((ann, i) => (
                           <p key={`dup-${i}`} className="text-muted-foreground text-lg py-2">{ann}</p>
                       ))}
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
    <ForgotPasswordDialog open={isForgotModalOpen} onOpenChange={setIsForgotModalOpen} />
    </>
  );
}
