
'use client';

import Link from 'next/link';
import { Icon } from './icon';
import { getSchoolName, getLogoUrl } from '@/lib/actions';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export function Logo() {
  const [schoolName, setSchoolName] = useState('St. Lassalle Thoothukudi');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    getSchoolName().then(setSchoolName);
    getLogoUrl().then(setLogoUrl);
  }, []);

  if (!isClient) {
      return (
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Icon className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg font-headline">
                {schoolName}
            </span>
        </Link>
      );
  }

  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      {logoUrl ? (
          <Image src={logoUrl} alt={`${schoolName} Logo`} width={40} height={40} className="object-contain h-10" />
      ) : (
          <Icon className="h-6 w-6 text-primary" />
      )}
      <span className="font-semibold text-lg font-headline">
          {schoolName}
      </span>
    </Link>
  );
}
