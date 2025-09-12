
import type { Metadata } from 'next';
import { getSchoolName, getMetadataForPage, getMenuConfig } from '@/lib/actions';
import { notFound } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const schoolName = await getSchoolName();
  const metadata = await getMetadataForPage('faq');
  
  return {
    title: metadata?.title || `FAQ | ${schoolName}`,
    description: metadata?.description,
  };
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const menuConfig = await getMenuConfig();
  if (!menuConfig.faq.enabled) {
    notFound();
  }
  return children;
}
