
import type { Metadata } from 'next';
import { getSchoolName, getMetadataForPage } from '@/lib/actions';

export async function generateMetadata(): Promise<Metadata> {
  const schoolName = await getSchoolName();
  const metadata = await getMetadataForPage('academics');
  
  return {
    title: metadata?.title || `Academics | ${schoolName}`,
    description: metadata?.description,
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
