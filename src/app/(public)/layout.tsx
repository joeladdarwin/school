
import { PublicLayout } from '@/components/public-layout';
import { getMetadataForPage, getSchoolName, getLogoUrl, getMenuConfig, getStudentConfig, getCmsConfig } from '@/lib/actions';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const schoolName = await getSchoolName();
  const metadata = await getMetadataForPage('home');
  return {
    title: {
      default: metadata?.title || schoolName,
      template: `%s | ${schoolName}`,
    },
    description: metadata?.description,
  };
}

export default async function PublicPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [schoolName, logoUrl, menuConfig, studentConfig, cmsConfig] = await Promise.all([
    getSchoolName(),
    getLogoUrl(),
    getMenuConfig(),
    getStudentConfig(),
    getCmsConfig(),
  ]);

  const allDisabled = Object.values(menuConfig).every(item => !item.enabled);

  if (allDisabled) {
    redirect('/under-construction');
  }

  return (
    <PublicLayout 
      schoolName={schoolName} 
      logoUrl={logoUrl}
      menuConfig={menuConfig}
      studentConfig={studentConfig}
      cmsConfig={cmsConfig}
    >
      {children}
    </PublicLayout>
  );
}
