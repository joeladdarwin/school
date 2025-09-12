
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
import { Toaster } from './ui/toaster';

export function LayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const getLayout = () => {
    if (pathname.startsWith('/admin')) {
      return <AdminLayout>{children}</AdminLayout>;
    }
    if (pathname.startsWith('/principal')) {
      return <PrincipalLayout>{children}</PrincipalLayout>;
    }
    if (pathname.startsWith('/manager')) {
      return <ManagerLayout>{children}</ManagerLayout>;
    }
    if (pathname.startsWith('/accountant')) {
      return <AccountantLayout>{children}</AccountantLayout>;
    }
    if (pathname.startsWith('/teachers')) {
      return <TeacherLayout>{children}</TeacherLayout>;
    }
    if (pathname.startsWith('/librarian')) {
      return <LibrarianLayout>{children}</LibrarianLayout>;
    }
    if (pathname.startsWith('/student')) {
      return <StudentLayout>{children}</StudentLayout>;
    }
    if (pathname.startsWith('/lab-assistant')) {
      return <LabAssistantLayout>{children}</LabAssistantLayout>;
    }
    if (pathname.startsWith('/office-staff')) {
        return <OfficeStaffLayout>{children}</OfficeStaffLayout>;
    }
    if (pathname.startsWith('/sports-coach')) {
        return <SportsCoachLayout>{children}</SportsCoachLayout>;
    }
    if (pathname.startsWith('/it-admin')) {
        return <ItAdminLayout>{children}</ItAdminLayout>;
    }
    if (pathname.startsWith('/support-staff')) {
        return <SupportStaffLayout>{children}</SupportStaffLayout>;
    }
    
    return <>{children}</>;
  };

  return (
    <>
      {getLayout()}
      <Toaster />
    </>
  );
}
