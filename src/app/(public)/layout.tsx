
import { PublicLayout } from '@/components/public-layout';
import { getMetadataForPage, getSchoolName, getLogoUrl, getMenuConfig } from '@/lib/actions';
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
  const menuConfig = await getMenuConfig();
  const allDisabled = Object.values(menuConfig).every(item => !item.enabled);

  if (allDisabled) {
    redirect('/under-construction');
  }

  const schoolName = await getSchoolName();
  const logoUrl = await getLogoUrl();

  return <PublicLayout schoolName={schoolName} logoUrl={logoUrl}>{children}</PublicLayout>;
}
