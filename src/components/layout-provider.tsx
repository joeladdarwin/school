
'use client';

import { usePathname } from 'next/navigation';
import AdminLayout from '@/app/admin/layout';
import PrincipalLayout from '@/app/principal/layout';
import ManagerLayout from '@/app/manager/layout';
import AccountantLayout from '@/app/accountant/layout';
import TeacherLayout from '@/app/teachers/layout';
import LibrarianLayout from '@/app/librarian/layout';
import StudentLayout from '@/app/student/layout';
import LabAssistantLayout from '@/app/lab-assistant/layout';
import OfficeStaffLayout from '@/app/office-staff/layout';
import SportsCoachLayout from '@/app/sports-coach/layout';
import ItAdminLayout from '@/app/it-admin/layout';
import SupportStaffLayout from '@/app/support-staff/layout';
import { PublicLayout } from '@/components/public-layout';
import { Toaster } from './ui/toaster';

export function LayoutProvider({
  children,
  schoolName,
  logoUrl,
}: {
  children: React.ReactNode;
  schoolName: string;
  logoUrl: string | null;
}) {
  const pathname = usePathname();

  const getLayout = () => {
    if (pathname.startsWith('/admin')) {
      return <AdminLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</AdminLayout>;
    }
    if (pathname.startsWith('/principal')) {
      return <PrincipalLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</PrincipalLayout>;
    }
    if (pathname.startsWith('/manager')) {
      return <ManagerLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</ManagerLayout>;
    }
    if (pathname.startsWith('/accountant')) {
      return <AccountantLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</AccountantLayout>;
    }
    if (pathname.startsWith('/teachers')) {
      return <TeacherLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</TeacherLayout>;
    }
    if (pathname.startsWith('/librarian')) {
      return <LibrarianLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</LibrarianLayout>;
    }
    if (pathname.startsWith('/student')) {
      return <StudentLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</StudentLayout>;
    }
    if (pathname.startsWith('/lab-assistant')) {
      return <LabAssistantLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</LabAssistantLayout>;
    }
    if (pathname.startsWith('/office-staff')) {
        return <OfficeStaffLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</OfficeStaffLayout>;
    }
    if (pathname.startsWith('/sports-coach')) {
        return <SportsCoachLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</SportsCoachLayout>;
    }
    if (pathname.startsWith('/it-admin')) {
        return <ItAdminLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</ItAdminLayout>;
    }
    if (pathname.startsWith('/support-staff')) {
        return <SupportStaffLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</SupportStaffLayout>;
    }
    
    // Default to public layout
    return <PublicLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</PublicLayout>;
  };

  return (
    <>
      {getLayout()}
      <Toaster />
    </>
  );
}
