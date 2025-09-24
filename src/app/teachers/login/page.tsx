

'use client';

import { useState, useEffect, useActionState } from 'react';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Megaphone, Eye, EyeOff, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loginAction } from '@/lib/actions';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { getAnnouncements, resetStaffPasswordAction } from '@/lib/actions';
import type { Announcement } from '@/lib/types';
import { ForgotPasswordDialog } from '@/components/shared/forgot-password-dialog';
import { TeacherLoginForm } from '@/components/teacher/teacher-login-form';

export default function StaffLoginPage() {
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      const allAnnouncements = await getAnnouncements();
      setAnnouncements(allAnnouncements.filter(a => a.target === 'Everyone' || a.target === 'Teachers Only' || a.target === 'Parents Only'));
    };
    fetchAnnouncements();
  }, []);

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
          <TeacherLoginForm onForgotClick={() => setIsForgotModalOpen(true)} />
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

