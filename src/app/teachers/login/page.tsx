
"use client";

import { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getManagerConfig, getPrincipalConfig, getAccountantConfig, getTeacherConfig, getLibrarianConfig } from '@/lib/actions';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import * as bcrypt from 'bcryptjs';


const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function StaffLoginPage() {
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();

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
                placeholder="e.g., Teacher1 or principal" 
                {...register("username")}
              />
              {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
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
        </CardContent>
      </Card>
    </div>
  );
}
