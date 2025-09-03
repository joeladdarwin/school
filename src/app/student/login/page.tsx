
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
import { Terminal, Megaphone, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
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

export default function StudentLoginPage() {
  const [loginError, setLoginError] = useState<string | null>(null);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    // This is a mock login.
    const isStudentLogin = /^student([1-9]|10)$/.test(data.username);

    if (isStudentLogin && data.password === "password") {
        setLoginError(null);
        if (typeof window !== 'undefined') {
          localStorage.setItem('studentUsername', data.username);
        }
        router.push('/student/dashboard/personal');
    } else {
        setLoginError("Invalid username or password. Try 'student1' and 'password'.");
    }
  };

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <div className="flex justify-center mb-4">
                <Logo />
            </div>
            <h1 className="text-3xl font-bold font-headline">Student Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your dashboard
            </p>
          </div>
           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                placeholder="e.g., student1" 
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
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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
  );
}
