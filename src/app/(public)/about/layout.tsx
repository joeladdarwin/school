
import type { Metadata } from 'next';
import { getSchoolName, getMetadataForPage, getMenuConfig } from '@/lib/actions';
import { notFound } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const schoolName = await getSchoolName();
  const metadata = await getMetadataForPage('about');
  
  return {
    title: metadata?.title || `About Us | ${schoolName}`,
    description: metadata?.description,
  };
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const menuConfig = await getMenuConfig();
  if (!menuConfig.aboutUs.enabled) {
    notFound();
  }
  return children;
}
