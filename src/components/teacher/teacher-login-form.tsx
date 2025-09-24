
'use client';

import { useState, useEffect, useActionState } from 'react';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Eye, EyeOff, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loginAction } from '@/lib/actions';
import { useRouter } from 'next/navigation';

const loginSchema = z.object({
  role: z.string().min(1, "Role is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const staffRoles = ["Administrator", "Principal", "Manager", "Accountant", "Teacher", "Librarian", "Lab Assistant", "Office Staff", "Sports Coach", "IT Administrator", "Support Staff"];

export function TeacherLoginForm({ onForgotClick }: { onForgotClick: () => void }) {
  const router = useRouter();
  const [state, formAction] = useActionState(loginAction, { message: null, role: null, loginId: null });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const [showPassword, setShowPassword] = useState(false);
  const role = watch("role");
  const username = watch("username");
  

  useEffect(() => {
    if (state.role) {
      let dashboardPath = '';
      if (typeof window !== 'undefined' && state.loginId) {
        localStorage.setItem('teacherUsername', state.loginId);
      }
      switch (state.role.toLowerCase()) {
        case 'manager': dashboardPath = '/manager/dashboard'; break;
        case 'principal': dashboardPath = '/principal/dashboard'; break;
        case 'accountant': dashboardPath = '/accountant/dashboard'; break;
        case 'teacher': dashboardPath = '/teachers/dashboard'; break;
        case 'librarian': dashboardPath = '/librarian/dashboard'; break;
        case 'lab assistant': dashboardPath = '/lab-assistant/dashboard'; break;
        case 'office staff': dashboardPath = '/office-staff/dashboard'; break;
        case 'sports coach': dashboardPath = '/sports-coach/dashboard'; break;
        case 'it administrator': dashboardPath = '/it-admin/dashboard'; break;
        case 'support staff': dashboardPath = '/support-staff/dashboard'; break;
        case 'administrator': dashboardPath = '/admin/dashboard'; break;
        default: router.push('/'); // Fallback
      }
      router.push(dashboardPath);
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="role">Login as</Label>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {staffRoles.map((role) => (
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

      {username && (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Button type="button" variant="link" className="p-0 h-auto text-sm" onClick={onForgotClick}>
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
                onClick={() => setShowPassword((prev) => !prev)}
            >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            </div>
            {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
        </div>
      )}

      {state.message && !state.role && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Login Failed</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting || !role || !username}>
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isSubmitting ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
