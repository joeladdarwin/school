
import { PublicLayout } from '@/components/public-layout';
import { getMetadataForPage, getSchoolName } from '@/lib/actions';
import type { Metadata } from 'next';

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

export default function PublicPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublicLayout>{children}</PublicLayout>;
}
