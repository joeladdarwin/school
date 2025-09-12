
import { getSchoolName, getLogoUrl } from '@/lib/actions';
import { LogoClient } from './logo-client';

export async function Logo() {
  const [schoolName, logoUrl] = await Promise.all([
      getSchoolName(),
      getLogoUrl()
  ]);

  return <LogoClient schoolName={schoolName} logoUrl={logoUrl} />;
}
