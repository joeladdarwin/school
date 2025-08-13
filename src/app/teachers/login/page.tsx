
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
import { auth, db } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import type { StaffMember } from '@/lib/types';


const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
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
        const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
        const user = userCredential.user;

        // Fetch user profile from Firestore to get their role
        const userDocRef = doc(db, "teachers", user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (!userDocSnap.exists()) {
            setLoginError("No staff profile found for this user.");
            await auth.signOut();
            return;
        }
        
        const staffProfile = userDocSnap.data() as StaffMember;
        
        if (typeof window !== 'undefined') {
            localStorage.setItem('teacherUsername', staffProfile.firstName); // Using name for display
        }

        // Redirect based on role and config
        switch (staffProfile.role) {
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
                setLoginError(`The role "${staffProfile.role}" does not have an accessible dashboard.`);
                await auth.signOut(); // Log out if no valid dashboard
                break;
        }

    } catch (error: any) {
        console.error("Firebase Auth Error:", error);
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            setLoginError("Invalid email or password. Please check your credentials and try again.");
        } else {
            setLoginError("An unexpected error occurred during login. Please try again later.");
        }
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
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="e.g., staff@example.com" 
                {...register("email")}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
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
