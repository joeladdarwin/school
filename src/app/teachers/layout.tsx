
import { PublicLayout } from '@/components/public-layout';

export default function TeachersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublicLayout>{children}</PublicLayout>;
}
