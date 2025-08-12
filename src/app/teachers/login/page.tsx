
"use client";

import { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from 'react-i18next';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig, getStaffDirectory } from '@/lib/actions';

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function StaffLoginPage() {
  const { t } = useTranslation();
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    // In a real app, you would have a more secure password check.
    // For this demo, we'll check against the generated user and a static password.
    if (data.password !== "password" && data.password !== "teacher") {
        setLoginError("Invalid username or password.");
        return;
    }

    const staffDirectory = await getStaffDirectory();
    const user = staffDirectory.find(staff => staff.loginId === data.username);

    if (!user) {
        setLoginError("Invalid username or password.");
        return;
    }

    setLoginError(null);

    // Store username for dashboard personalization
    if (typeof window !== 'undefined') {
        localStorage.setItem('teacherUsername', user.loginId);
    }
    
    switch (user.role) {
        case 'Manager':
            const managerConfig = await getManagerConfig();
            if (managerConfig.enabled) router.push('/manager/dashboard');
            else setLoginError("Manager role has been disabled by the administrator.");
            break;
        case 'Principal':
            const principalConfig = await getPrincipalConfig();
            if (principalConfig.enabled) router.push('/principal/dashboard');
            else setLoginError("Principal role has been disabled by the administrator.");
            break;
        case 'Accountant':
            const accountantConfig = await getAccountantConfig();
            if (accountantConfig.enabled) router.push('/accountant/dashboard');
            else setLoginError("Accountant role has been disabled by the administrator.");
            break;
        case 'Librarian':
            const librarianConfig = await getLibrarianConfig();
            if (librarianConfig.enabled) router.push('/librarian/dashboard');
            else setLoginError("Librarian role has been disabled by the administrator.");
            break;
        case 'Teacher':
             const teacherConfig = await getTeacherConfig();
            if (teacherConfig.enabled) router.push('/teachers/dashboard');
            else setLoginError("Teacher role has been disabled by the administrator.");
            break;
        default:
            // For any other roles that might be added but don't have a dashboard
            setLoginError(`The role "${user.role}" does not have an accessible dashboard.`);
            break;
    }
  };

  return (
    <div className="container flex items-center justify-center py-12 md:py-24">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold font-headline">Staff Login</CardTitle>
          <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                placeholder="e.g., joelad.m or principal" 
                {...register("username")}
              />
              {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="password"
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
        </CardContent>
      </Card>
    </div>
  );
}
