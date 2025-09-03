

"use client";

import { useState, useEffect, useActionState, useRef } from 'react';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Megaphone, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig, resetStaffPasswordAction, getLabAssistantConfig, getOfficeStaffConfig, getSportsCoachConfig, getItAdminConfig, getSupportStaffConfig, getAnnouncements } from '@/lib/actions';
import { doc, getDoc, DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import * as bcrypt from 'bcryptjs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { useFormStatus } from 'react-dom';
import { Logo } from '@/components/logo';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Announcement } from '@/lib/types';


const loginSchema = z.object({
  role: z.string().min(1, "Role is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const staffRoles = ["Administrator", "Principal", "Manager", "Accountant", "Teacher", "Librarian", "Lab Assistant", "Office Staff", "Sports Coach", "IT Administrator", "Support Staff"];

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

export default function StaffLoginPage() {
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [usernameLength, setUsernameLength] = useState(0);
  const [passwordLength, setPasswordLength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
        const allAnnouncements = await getAnnouncements();
        setAnnouncements(allAnnouncements.filter(a => a.target === 'Everyone' || a.target === 'Teachers Only' || a.target === 'Parents Only'));
    };
    fetchAnnouncements();
  }, []);


  const { register, handleSubmit, formState: { errors, isSubmitting }, control, watch } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'
  });

  const username = watch("username");
  const password = watch("password");
  const role = watch("role");

  useEffect(() => {
    setUsernameLength(username?.length || 0);
  }, [username]);

  useEffect(() => {
    setPasswordLength(password?.length || 0);
  }, [password]);

  const handleLoginSuccess = async (role: string, staffData: DocumentData) => {
    let config;
    let dashboardPath = '';

    switch (role) {
        case 'Manager':
            config = await getManagerConfig();
            dashboardPath = '/manager/dashboard';
            break;
        case 'Principal':
            config = await getPrincipalConfig();
            dashboardPath = '/principal/dashboard';
            break;
        case 'Accountant':
            config = await getAccountantConfig();
            dashboardPath = '/accountant/dashboard';
            break;
        case 'Teacher':
            config = await getTeacherConfig();
            dashboardPath = '/teachers/dashboard';
            if (typeof window !== 'undefined') {
                localStorage.setItem('teacherUsername', staffData.loginId);
            }
            break;
        case 'Librarian':
            config = await getLibrarianConfig();
            dashboardPath = '/librarian/dashboard';
            break;
        case 'Lab Assistant':
            config = await getLabAssistantConfig();
            dashboardPath = '/lab-assistant/dashboard';
            if (typeof window !== 'undefined') {
                localStorage.setItem('teacherUsername', staffData.loginId);
            }
            break;
        case 'Office Staff':
            config = await getOfficeStaffConfig();
            dashboardPath = '/office-staff/dashboard';
            break;
        case 'Sports Coach':
            config = await getSportsCoachConfig();
            dashboardPath = '/sports-coach/dashboard';
            break;
        case 'IT Administrator':
            config = await getItAdminConfig();
            dashboardPath = '/it-admin/dashboard';
            break;
        case 'Support Staff':
            config = await getSupportStaffConfig();
            dashboardPath = '/support-staff/dashboard';
            break;
        case 'Administrator':
             dashboardPath = '/admin/dashboard';
             router.push(dashboardPath);
             return;
        default:
            setLoginError(`Role "${role}" is not configured for login.`);
            return;
    }

    if (config && config.enabled) {
        router.push(dashboardPath);
    } else {
        setLoginError(`The ${role} role has been disabled by the administrator.`);
    }
  }

  const onSubmit = async (data: LoginFormData) => {
    setLoginError(null);
    try {
        const collectionName = data.role === 'Administrator' ? 'administrator' : 'staff';
        const userDocRef = doc(db, collectionName, data.username);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
            const userData = userDoc.data();

            if (userData.role !== data.role) {
                setLoginError("Invalid credentials for the selected role.");
                return;
            }

            const passwordMatch = await bcrypt.compare(data.password, userData.password);
            
            if (passwordMatch) {
                await handleLoginSuccess(data.role, userData);
            } else {
                setLoginError("Invalid username or password.");
            }
        } else {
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
              <Label htmlFor="role">Login as</Label>
              <Controller
                    control={control}
                    name="role"
                    render={({ field }) => (
                         <Select onValueChange={field.onChange} defaultValue={field.value} disabled={usernameLength > 0}>
                            <SelectTrigger id="role">
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                {staffRoles.map(role => (
                                    <SelectItem key={role} value={role}>{role}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                />
              {errors.role && <p className="text-sm text-destructive">{errors.role.message}</p>}
            </div>

            {role && (
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  placeholder="e.g., principal or teacher" 
                  {...register("username")}
                />
                {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
              </div>
            )}
            
            {usernameLength >= 4 && (
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <Button type="button" variant="link" className="p-0 h-auto text-sm" onClick={() => setIsForgotModalOpen(true)}>
                            Forgot password?
                        </Button>
                    </div>
                <div className="relative">
                    <Input 
                        id="password" 
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...register("password")}
                        className="pr-10"
                    />
                    <Button 
                        type="button" 
                        variant="ghost" 
                        size="icon" 
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                        onClick={() => setShowPassword(prev => !prev)}
                    >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                </div>
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                </div>
            )}
            
            {loginError && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Login Failed</AlertTitle>
                <AlertDescription>{loginError}</AlertDescription>
              </Alert>
            )}

            {passwordLength >= 4 && (
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>
            )}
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
                    {announcements.length > 0 ? (
                        <div className="absolute top-0 animate-marquee-long space-y-4">
                        {announcements.map((ann, i) => (
                            <div key={i} className="py-2">
                                <p className="font-semibold">{ann.title}</p>
                                <p className="text-muted-foreground">{ann.message}</p>
                            </div>
                        ))}
                        {announcements.map((ann, i) => (
                            <div key={`dup-${i}`} className="py-2">
                                <p className="font-semibold">{ann.title}</p>
                                <p className="text-muted-foreground">{ann.message}</p>
                            </div>
                        ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-muted-foreground">No announcements at this time.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
    <ForgotPasswordDialog open={isForgotModalOpen} onOpenChange={setIsForgotModalOpen} />
    </>
  );
}
