
'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import type { MenuConfig, StudentConfig, CmsConfig } from '@/lib/types';

export function PublicLayout({ 
  children, 
  schoolName, 
  logoUrl,
  menuConfig,
  studentConfig,
  cmsConfig
}: { 
  children: React.ReactNode, 
  schoolName: string, 
  logoUrl: string | null,
  menuConfig: MenuConfig,
  studentConfig: StudentConfig,
  cmsConfig: CmsConfig,
}) {
  return (
    <I18nextProvider i18n={i18n}>
      <Header schoolName={schoolName} logoUrl={logoUrl} menuConfig={menuConfig} />
      <main className="flex-grow">{children}</main>
      <Footer 
        schoolName={schoolName} 
        logoUrl={logoUrl} 
        menuConfig={menuConfig}
        studentConfig={studentConfig}
        cmsConfig={cmsConfig}
      />
    </I18nextProvider>
  );
}
